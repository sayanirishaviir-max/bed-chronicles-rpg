import { computeOfficialMarks } from './syllabusData';
import { PlayerSave } from './types';

export function downloadAchievementCardPng(save: PlayerSave, collegeName?: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const marks = computeOfficialMarks(save);
  const entries = Object.values(save.answeredQuestions);
  const accuracy =
    entries.length > 0
      ? Math.round((entries.filter((e) => e.correct).length / entries.length) * 100)
      : 0;

  // Deep heritage navy background gradient
  const bg = ctx.createLinearGradient(0, 0, 1200, 675);
  bg.addColorStop(0, '#0E1926');
  bg.addColorStop(0.55, '#16283D');
  bg.addColorStop(1, '#0F1E2E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 675);

  // Subtle decorative golden double frame
  ctx.strokeStyle = 'rgba(217, 164, 65, 0.72)';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, 1144, 619);
  ctx.strokeStyle = 'rgba(217, 164, 65, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, 1120, 595);

  // Top corner accent line
  ctx.fillStyle = '#D9A441';
  ctx.fillRect(80, 96, 84, 3);

  // Header metadata
  ctx.fillStyle = '#F5C563';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText((collegeName || 'B.Ed. Chronicles College').toUpperCase(), 80, 84);

  ctx.fillStyle = '#FAF7F0';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Achievement Card', 80, 166);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '22px sans-serif';
  ctx.fillText('B.Ed. Chronicles · Verified Student Progress', 80, 206);

  // Student Identity Panel
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(80, 240, 1040, 128);
  ctx.strokeStyle = 'rgba(217, 164, 65, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(80, 240, 1040, 128);

  ctx.fillStyle = '#FEF3C7';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText(save.playerName || 'Student', 112, 300);

  ctx.fillStyle = '#93C5FD';
  ctx.font = '22px monospace';
  ctx.fillText(
    `ID: ${save.rollNumber}   ·   Session: ${save.session || '2025-2027'}   ·   Semester ${save.currentSemester || 1}   ·   Level ${save.level}`,
    112,
    340
  );

  // 4 Key Metric Tiles
  const metrics = [
    { label: 'Total XP', value: `${save.xp}` },
    { label: 'Accuracy', value: `${accuracy}%` },
    { label: 'Marks / 2000', value: `${marks.grandTotal}` },
    { label: 'On Time / Late / Miss', value: `${save.onTimeCount || 0} / ${save.lateCount || 0} / ${save.missedClassesCount || 0}` },
  ];

  const cardW = 242;
  const gap = 24;
  metrics.forEach((m, idx) => {
    const x = 80 + idx * (cardW + gap);
    const y = 408;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.fillRect(x, y, cardW, 130);
    ctx.strokeStyle = 'rgba(250, 247, 240, 0.16)';
    ctx.strokeRect(x, y, cardW, 130);

    ctx.fillStyle = '#F5C563';
    ctx.font = 'bold 34px monospace';
    ctx.fillText(m.value, x + 22, y + 66);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '17px sans-serif';
    ctx.fillText(m.label, x + 22, y + 102);
  });

  // Attendance & Punctuality Streak Badge Stamp
  const onTime = save.onTimeCount || 0;
  const late = save.lateCount || 0;
  const streak = save.loginStreak || 1;
  const attTier =
    onTime >= 5 || streak >= 7
      ? { label: 'GOLD PUNCTUALITY BADGE', bg: '#D9A441', fg: '#141C24' }
      : onTime >= 2 || streak >= 3
        ? { label: 'SILVER REGULAR BADGE', bg: '#CBD5E1', fg: '#141C24' }
        : { label: 'RISING TRAINEE BADGE', bg: '#0F766E', fg: '#FAF7F0' };

  ctx.fillStyle = attTier.bg;
  ctx.fillRect(835, 58, 285, 38);
  ctx.fillStyle = attTier.fg;
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`★ ${attTier.label}`, 977, 82);
  ctx.textAlign = 'left';

  // Bottom badges summary & timestamp
  const methods = save.methodSubjects || ['Bengali', 'History'];
  ctx.fillStyle = '#94A3B8';
  ctx.font = '18px sans-serif';
  ctx.fillText(
    `Methods: ${methods[0]} & ${methods[1]}   ·   Streak: ${streak}d   ·   On-Time: ${onTime} / Late: ${late}   ·   Credits: ${marks.totalCredits}/80`,
    80,
    598
  );

  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FDE68A';
  ctx.font = 'bold 18px monospace';
  ctx.fillText(`Issued ${dateStr}`, 1120, 598);

  const link = document.createElement('a');
  link.download = `BEd_Chronicles_${save.rollNumber}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
