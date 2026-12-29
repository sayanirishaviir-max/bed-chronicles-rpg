import { useMemo, useState } from 'react';
import { X, Trophy, Medal, Clock, Target } from 'lucide-react';
import { getMergedAuthorizedStudents } from '../game/authorizedStudents';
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
}

export function LeaderboardModal({
  save,
  onClose,
}: {
  save: PlayerSave;
  onClose: () => void;
}) {
  const [sessionFilter, setSessionFilter] = useState<string>(save.session || 'ALL');
  const [semFilter, setSemFilter] = useState<number>(save.currentSemester || 0);
  const [sortKey, setSortKey] = useState<SortKey>('xp');

  const sessions = useMemo(() => {
    const set = new Set<string>();
    for (const s of getMergedAuthorizedStudents()) set.add(s.session);
    return ['ALL', ...Array.from(set).sort()];
  }, []);

  const rows = useMemo<LeaderboardRow[]>(() => {
    const students = getMergedAuthorizedStudents();
    const myEntries = Object.values(save.answeredQuestions);
    const myAccuracy =
      myEntries.length > 0
        ? Math.round((myEntries.filter((e) => e.correct).length / myEntries.length) * 100)
        : 0;
    const myId = save.rollNumber.trim().toUpperCase();

    const mapped = students
      .filter((s) => s.status.toLowerCase() === 'active')
      .map((s) => {
        const isMe = s.id.toUpperCase() === myId;
        if (isMe) {
          return {
            id: s.id,
            name: save.playerName || s.name,
            session: save.session || s.session,
            semester: save.currentSemester || s.semester,
            xp: save.xp,
            accuracy: myAccuracy,
            onTimeCount: save.onTimeCount || 0,
            isCurrentUser: true,
          };
        }
        return {
          id: s.id,
          name: s.name,
          session: s.session,
          semester: s.semester,
          xp: 0,
          accuracy: 0,
          onTimeCount: 0,
          isCurrentUser: false,
        };
      });

    // If current user isn't inside roster for some reason, ensure they show up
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
  }, [save, sessionFilter, semFilter, sortKey]);

  const myRank = rows.findIndex((r) => r.isCurrentUser) + 1;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/78 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#172636] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-[#FDE68A]" />
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold">Batch Leaderboard</h3>
              <p className="text-[11px] text-[#CBD5E1] font-mono-num">
                {myRank > 0 ? `Your Position: #${myRank} of ${rows.length}` : `${rows.length} Authorized Students`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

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

        <div className="px-4 py-2 bg-[#FFFBEB] border-b border-[#E5C97B]/60 text-[11px] text-[#78350F] shrink-0">
          তোমার ব্যাচের অনুমোদিত শিক্ষার্থীদের তালিকা এখানে দেখাচ্ছে। তোমার XP, Accuracy ও On-Time স্কোর লাইভ আপডেট হয়!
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
                    <div className="truncate max-w-[180px] sm:max-w-[240px]">
                      {r.name} {r.isCurrentUser ? '(You)' : ''}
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
