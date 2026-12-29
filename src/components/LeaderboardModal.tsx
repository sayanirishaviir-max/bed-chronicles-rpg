import { useEffect, useMemo, useState } from 'react';
import { X, Trophy, Medal, Clock, Target, Cloud, RefreshCw, Sparkles } from 'lucide-react';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getMergedAuthorizedStudents } from '../game/authorizedStudents';
import { getCurrentWeekKey } from '../game/featuresData';
import { auth } from '../services/firebaseClient';
import { fetchCloudLeaderboard, LeaderboardEntry, syncLeaderboardEntry } from '../services/portalService';
import { PlayerSave } from '../game/types';

type SortKey = 'xp' | 'accuracy' | 'ontime';

interface LeaderboardRow {
  id: string;
  name: string;
  session: string;
  semester: number;
  xp: number;
  accuracy: number;
  onTimeCount: number;
  isCurrentUser: boolean;
  isCloudSynced: boolean;
}

export function LeaderboardModal({
  save,
  onClaimWeeklyChallenge,
  onClose,
}: {
  save: PlayerSave;
  onClaimWeeklyChallenge?: (weekKey: string, xp: number, credits: number) => void;
  onClose: () => void;
}) {
  const [sessionFilter, setSessionFilter] = useState<string>(save.session || 'ALL');
  const [semFilter, setSemFilter] = useState<number>(save.currentSemester || 0);
  const [sortKey, setSortKey] = useState<SortKey>('xp');
  const [cloudEntries, setCloudEntries] = useState<LeaderboardEntry[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  const weekKey = getCurrentWeekKey();
  const weeklyClaimed = save.weeklyChallengeClaimedKey === weekKey;
  const myEntries = Object.values(save.answeredQuestions);
  const myCorrect = myEntries.filter((e) => e.correct).length;
  const myAccuracy = myEntries.length > 0 ? Math.round((myCorrect / myEntries.length) * 100) : 0;
  const weeklyDone = myCorrect >= 5 || (save.onTimeCount || 0) >= 1 || (save.villageMissionsDone || []).length >= 1;

  const loadCloud = async () => {
    setLoadingCloud(true);
    const data = await fetchCloudLeaderboard();
    setCloudEntries(data);
    setLoadingCloud(false);
  };

  useEffect(() => {
    void loadCloud();
  }, []);

  const handleSyncToCloud = async () => {
    setSyncing(true);
    setSyncMsg(null);
    try {
      if (!auth.currentUser || !auth.currentUser.emailVerified) {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await signInWithPopup(auth, provider);
      }
      await syncLeaderboardEntry(save);
      await loadCloud();
      setSyncMsg('Your live score is now synced to the Cloud Leaderboard!');
    } catch (err) {
      setSyncMsg(err instanceof Error ? err.message : 'Cloud sync cancelled.');
    } finally {
      setSyncing(false);
    }
  };

  const sessions = useMemo(() => {
    const set = new Set<string>();
    for (const s of getMergedAuthorizedStudents()) set.add(s.session);
    for (const c of cloudEntries) set.add(c.session);
    return ['ALL', ...Array.from(set).sort()];
  }, [cloudEntries]);

  const rows = useMemo<LeaderboardRow[]>(() => {
    const students = getMergedAuthorizedStudents();
    const myId = save.rollNumber.trim().toUpperCase();
    const cloudByRoll = new Map<string, LeaderboardEntry>();
    for (const c of cloudEntries) {
      const k = c.rollNumber.trim().toUpperCase();
      const prev = cloudByRoll.get(k);
      if (!prev || (c.xp || 0) >= (prev.xp || 0)) cloudByRoll.set(k, c);
    }

    const mapped = students
      .filter((s) => s.status.toLowerCase() === 'active')
      .map((s) => {
        const idUpper = s.id.toUpperCase();
        const isMe = idUpper === myId;
        const cloud = cloudByRoll.get(idUpper);
        if (isMe) {
          return {
            id: s.id,
            name: save.playerName || s.name,
            session: save.session || s.session,
            semester: save.currentSemester || s.semester,
            xp: Math.max(save.xp, cloud?.xp || 0),
            accuracy: myAccuracy || cloud?.accuracyPct || 0,
            onTimeCount: Math.max(save.onTimeCount || 0, cloud?.onTimeCount || 0),
            isCurrentUser: true,
            isCloudSynced: Boolean(cloud),
          };
        }
        return {
          id: s.id,
          name: cloud?.studentName || s.name,
          session: cloud?.session || s.session,
          semester: cloud?.currentSemester || s.semester,
          xp: cloud?.xp || 0,
          accuracy: cloud?.accuracyPct || 0,
          onTimeCount: cloud?.onTimeCount || 0,
          isCurrentUser: false,
          isCloudSynced: Boolean(cloud),
        };
      });

    if (!mapped.some((r) => r.isCurrentUser)) {
      mapped.push({
        id: save.rollNumber,
        name: save.playerName,
        session: save.session || '2025-2027',
        semester: save.currentSemester || 1,
        xp: save.xp,
        accuracy: myAccuracy,
        onTimeCount: save.onTimeCount || 0,
        isCurrentUser: true,
        isCloudSynced: cloudByRoll.has(myId),
      });
    }

    const filtered = mapped.filter((r) => {
      if (sessionFilter !== 'ALL' && r.session !== sessionFilter) return false;
      if (semFilter !== 0 && r.semester !== semFilter) return false;
      return true;
    });

    filtered.sort((a, b) => {
      if (sortKey === 'xp') return b.xp - a.xp || b.accuracy - a.accuracy || a.name.localeCompare(b.name);
      if (sortKey === 'accuracy') return b.accuracy - a.accuracy || b.xp - a.xp || a.name.localeCompare(b.name);
      return b.onTimeCount - a.onTimeCount || b.xp - a.xp || a.name.localeCompare(b.name);
    });

    return filtered;
  }, [save, cloudEntries, myAccuracy, sessionFilter, semFilter, sortKey]);

  const myRank = rows.findIndex((r) => r.isCurrentUser) + 1;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#172636] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-[#FDE68A]" />
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold">Live Cloud Leaderboard</h3>
              <p className="text-[11px] text-[#CBD5E1] font-mono-num">
                {myRank > 0 ? `Your Rank: #${myRank} of ${rows.length}` : `${rows.length} Authorized Students`} ·{' '}
                {loadingCloud ? 'Loading cloud…' : `${cloudEntries.length} Cloud Synced`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={syncing}
              onClick={handleSyncToCloud}
              className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg bg-[#D9A441] text-[#141C24] text-xs font-bold hover:bg-[#E8B857] cursor-pointer disabled:opacity-50"
            >
              <Cloud className="w-3.5 h-3.5" />
              {syncing ? 'Syncing…' : 'Sync Score'}
            </button>
            <button
              type="button"
              onClick={() => void loadCloud()}
              title="Refresh Cloud Rankings"
              className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingCloud ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Weekly Challenge Banner */}
        <div className="px-4 py-2.5 bg-[#FFFBEB] border-b border-[#E5C97B]/70 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#78350F]">
            <Sparkles className="w-4 h-4 text-[#D97706] shrink-0" />
            <span>
              <strong>Weekly Challenge ({weekKey}):</strong> Answer 5 Qs right, attend 1 class on time, or complete 1 village mission (+120 XP · +40 Cr).
            </span>
          </div>
          {weeklyClaimed ? (
            <span className="text-xs font-bold text-[#059669]">Claimed ✓</span>
          ) : weeklyDone && onClaimWeeklyChallenge ? (
            <button
              type="button"
              onClick={() => onClaimWeeklyChallenge(weekKey, 120, 40)}
              className="min-h-[32px] px-3 rounded-lg bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
            >
              Claim Reward
            </button>
          ) : (
            <span className="text-[11px] font-mono-num text-[#92400E]">In Progress</span>
          )}
        </div>

        {syncMsg && (
          <div className="px-4 py-1.5 bg-[#ECFDF5] border-b border-[#A7F3D0] text-[11px] font-semibold text-[#065F46] shrink-0">
            {syncMsg}
          </div>
        )}

        {/* Filters & Sort */}
        <div className="px-4 py-3 bg-[#EFE9DC] border-b border-[#DFD6C2] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <select
              value={sessionFilter}
              onChange={(e) => setSessionFilter(e.target.value)}
              className="min-h-[34px] px-2.5 rounded-lg bg-white border border-[#D6CEBC] text-xs font-bold text-[#1E3A5F]"
            >
              {sessions.map((s) => (
                <option key={s} value={s}>
                  {s === 'ALL' ? 'All Sessions' : s}
                </option>
              ))}
            </select>
            <select
              value={semFilter}
              onChange={(e) => setSemFilter(Number(e.target.value))}
              className="min-h-[34px] px-2.5 rounded-lg bg-white border border-[#D6CEBC] text-xs font-bold text-[#1E3A5F]"
            >
              <option value={0}>All Semesters</option>
              <option value={1}>Semester 1</option>
              <option value={2}>Semester 2</option>
              <option value={3}>Semester 3</option>
              <option value={4}>Semester 4</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            {[
              { id: 'xp' as const, label: 'XP', icon: Medal },
              { id: 'accuracy' as const, label: 'Accuracy', icon: Target },
              { id: 'ontime' as const, label: 'On Time', icon: Clock },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSortKey(s.id)}
                  className={`inline-flex items-center gap-1 min-h-[34px] px-2.5 rounded-lg text-xs font-bold cursor-pointer ${
                    sortKey === s.id
                      ? 'bg-[#1E3A5F] text-[#FEF3C7]'
                      : 'bg-white border border-[#D6CEBC] text-[#475569]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto scroll-parchment">
          <table className="w-full text-xs sm:text-sm border-collapse tabular-nums">
            <thead className="sticky top-0 bg-[#F5EFE6] border-b border-[#D6CEBC] text-[#64748B]">
              <tr>
                <th className="py-2.5 px-3 text-left font-bold">#</th>
                <th className="py-2.5 px-3 text-left font-bold">Student</th>
                <th className="py-2.5 px-2.5 text-left font-bold hidden sm:table-cell">Session</th>
                <th className="py-2.5 px-2.5 text-right font-bold">XP</th>
                <th className="py-2.5 px-2.5 text-right font-bold">Acc</th>
                <th className="py-2.5 px-3 text-right font-bold">On Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE9DC]">
              {rows.slice(0, 60).map((r, idx) => (
                <tr
                  key={r.id}
                  className={
                    r.isCurrentUser ? 'bg-[#FEF3C7]/75 font-bold text-[#14202E]' : 'bg-white hover:bg-[#FAF7F0]'
                  }
                >
                  <td className="py-2.5 px-3 font-mono-num text-[#1E3A5F]">#{idx + 1}</td>
                  <td className="py-2.5 px-3">
                    <div className="truncate max-w-[180px] sm:max-w-[240px] flex items-center gap-1.5">
                      <span className="truncate">
                        {r.name} {r.isCurrentUser ? '(You)' : ''}
                      </span>
                      {r.isCloudSynced && (
                        <Cloud className="w-3 h-3 text-[#0F766E] shrink-0" aria-label="Cloud synced" />
                      )}
                    </div>
                    <div className="text-[10px] font-mono-num text-[#64748B]">
                      {r.id} · Sem {r.semester}
                    </div>
                  </td>
                  <td className="py-2.5 px-2.5 text-xs font-mono-num text-[#64748B] hidden sm:table-cell">
                    {r.session}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-num text-[#1E3A5F]">{r.xp}</td>
                  <td className="py-2.5 px-2.5 text-right font-mono-num">{r.accuracy}%</td>
                  <td className="py-2.5 px-3 text-right font-mono-num text-[#065F46]">{r.onTimeCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
