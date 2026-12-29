import { ExportResultPayload } from '../game/types';

export const RESULT_HEADERS = [
  'Timestamp',
  'College Unique ID',
  'Session',
  'Semester',
  'Student Name',
  'Gender',
  'Level',
  'XP',
  'Correct',
  'Attempted',
  'Accuracy (%)',
  'Grade',
  'Quests Done',
  'Sem 1',
  'Sem 2',
  'Sem 3',
  'Sem 4',
  'Badges',
  'Best Streak',
];

export interface SpreadsheetMeta {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  sheetTitles: string[];
}

export class SheetsAuthError extends Error {
  status = 401;
  constructor(message = 'Session expired. Please sign in with Google again.') {
    super(message);
  }
}

export function extractSpreadsheetId(input: string): string {
  const trimmed = input.trim();
  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch?.[1]) return urlMatch[1];
  return trimmed;
}

async function handleApiResponse(res: Response) {
  if (res.status === 401) {
    throw new SheetsAuthError();
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Google Sheets API error (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export async function fetchSpreadsheetMeta(
  accessToken: string,
  rawIdOrUrl: string
): Promise<SpreadsheetMeta> {
  const spreadsheetId = extractSpreadsheetId(rawIdOrUrl);
  if (!spreadsheetId) {
    throw new Error('Please enter a valid Google Sheet ID or URL.');
  }
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties.title`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  const data = await handleApiResponse(res);
  const sheetTitles: string[] = (data.sheets || [])
    .map((s: { properties?: { title?: string } }) => s?.properties?.title)
    .filter(Boolean);
  if (sheetTitles.length === 0) {
    throw new Error('No tabs found in the selected Google Sheet.');
  }
  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title || 'Google Sheet',
    spreadsheetUrl: data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}`,
    sheetTitles,
  };
}

export async function createResultsSpreadsheet(
  accessToken: string,
  title = 'B.Ed. Chronicles Results'
): Promise<SpreadsheetMeta> {
  const res = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { title },
      sheets: [
        {
          properties: {
            title: 'Results',
            gridProperties: { frozenRowCount: 1 },
          },
        },
      ],
    }),
  });
  const data = await handleApiResponse(res);
  const spreadsheetId: string = data.spreadsheetId;
  const tabTitle: string = data.sheets?.[0]?.properties?.title || 'Results';

  // Seed header row cleanly
  const headerRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(`'${tabTitle}'!A1:Q1`)}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [RESULT_HEADERS],
      }),
    }
  );
  await handleApiResponse(headerRes);

  return {
    spreadsheetId,
    title: data.properties?.title || title,
    spreadsheetUrl: data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}`,
    sheetTitles: [tabTitle],
  };
}

export async function ensureHeaderRowIfEmpty(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string
): Promise<void> {
  const range = `'${sheetTitle.replace(/'/g, "''")}'!A1:Q1`;
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  const data = await handleApiResponse(res);
  const existing = data?.values?.[0];
  if (!existing || existing.length === 0) {
    const putRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values: [RESULT_HEADERS] }),
      }
    );
    await handleApiResponse(putRes);
  }
}

export async function appendStudentResult(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  payload: ExportResultPayload
): Promise<{ updatedRange: string }> {
  await ensureHeaderRowIfEmpty(accessToken, spreadsheetId, sheetTitle);
  const row = [
    payload.timestamp,
    payload.rollNumber,
    payload.session || '2025-2027',
    payload.semester || 1,
    payload.studentName,
    payload.gender === 'male' ? 'Male' : 'Female',
    payload.level,
    payload.xp,
    payload.totalCorrect,
    payload.totalAttempted,
    payload.accuracyPct,
    payload.grade,
    `${payload.completedQuests}/${payload.totalQuests}`,
    payload.sem1Status,
    payload.sem2Status,
    payload.sem3Status,
    payload.sem4Status,
    payload.badgesCount,
    payload.bestStreak,
  ];
  const range = `'${sheetTitle.replace(/'/g, "''")}'!A:S`;
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: [row] }),
    }
  );
  const data = await handleApiResponse(res);
  return { updatedRange: data?.updates?.updatedRange || range };
}
