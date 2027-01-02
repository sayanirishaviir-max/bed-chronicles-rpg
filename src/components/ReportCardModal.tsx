import { Award, Printer, X } from 'lucide-react';
import { Language, PlayerSave } from '../game/types';

interface ReportCardModalProps {
  save: PlayerSave;
  language: Language;
  onClose: () => void;
}

export function ReportCardModal({ save, language, onClose }: ReportCardModalProps) {
  const bn = language === 'bn';
  const passed = save.semExamsPassed || [];
  const scores = save.semExamScores || {};
  const trustedBonds = Object.values(save.npcBonds || {}).filter((v) => v >= 45).length;

  const getGrade = (pct: number) => {
    if (pct >= 80) return 'O';
    if (pct >= 70) return 'A+';
    if (pct >= 60) return 'A';
    if (pct >= 50) return 'B+';
    if (pct >= 40) return 'B';
    return '—';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'প্রিন্টযোগ্য মার্কশিট ও রিপোর্ট কার্ড' : 'Printable Marksheet'}
    >
      <div className="w-full max-w-xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#142030] border-2 border-[#D9A441] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 bg-[#142030] px-5 py-4 text-white border-b-2 border-[#D9A441] print:hidden">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#FDE68A] flex items-center gap-2">
              <Award className="h-5 w-5" />
              {bn ? 'প্রগতি রিপোর্ট কার্ড ও মার্কশিট' : 'Academic Report Card'}
            </h2>
            <p className="text-xs text-[#CBD5E1]">
              Purba Medinipur B.Ed. College · {save.session || '2025–2027'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Student Header */}
          <div className="rounded-xl bg-white border border-[#C5902E]/45 p-4 grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="text-[#5C6672]">{bn ? 'শিক্ষার্থীর নাম' : 'Student Name'}</div>
              <div className="font-bold text-sm text-[#142030]">{save.playerName}</div>
            </div>
            <div>
              <div className="text-[#5C6672]">{bn ? 'রোল নম্বর' : 'Roll No.'}</div>
              <div className="font-mono font-bold text-sm text-[#142030]">
                {save.rollNumber || 'PMBED-01'}
              </div>
            </div>
            <div>
              <div className="text-[#5C6672]">{bn ? 'মোট অর্জিত XP' : 'Total XP'}</div>
              <div className="font-bold text-[#0F766E] tabular-nums">{save.xp} XP · Lvl {save.level}</div>
            </div>
            <div>
              <div className="text-[#5C6672]">{bn ? 'আস্থাভাজন সম্পর্ক' : 'Trusted Bonds'}</div>
              <div className="font-bold text-[#92400E] tabular-nums">{trustedBonds} ★</div>
            </div>
          </div>

          {/* 4-Semester Official Table */}
          <div className="rounded-xl border border-[#1C242B]/14 overflow-hidden bg-white">
            <table className="w-full text-xs">
              <thead className="bg-[#EFE9DC] text-[#142030]">
                <tr>
                  <th className="text-left px-3.5 py-2.5 font-bold">{bn ? 'সেমিস্টার' : 'Semester'}</th>
                  <th className="text-center px-3 py-2.5 font-bold">{bn ? 'অবস্থা' : 'Status'}</th>
                  <th className="text-center px-3 py-2.5 font-bold">{bn ? 'নম্বর' : 'Score'}</th>
                  <th className="text-right px-3.5 py-2.5 font-bold">{bn ? 'গ্রেড' : 'Grade'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C242B]/8">
                {[1, 2, 3, 4].map((sem) => {
                  const isPass = passed.includes(sem as 1 | 2 | 3 | 4);
                  const sc = scores[sem];
                  const pct = sc && sc.total > 0 ? Math.round((sc.score / sc.total) * 100) : isPass ? 75 : 0;
                  return (
                    <tr key={sem}>
                      <td className="px-3.5 py-3 font-bold text-[#142030]">
                        {bn ? `সেমিস্টার ${sem}` : `Semester ${sem}`}
                      </td>
                      <td className="px-3 py-3 text-center">
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            isPass ? 'bg-[#ECFDF5] text-[#065F46]' : 'bg-[#F1F5F9] text-[#64748B]'
                          }`}
                        >
                          {isPass ? (bn ? 'উত্তীর্ণ' : 'Passed') : bn ? 'চলছে / বাকি' : 'Pending'}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-center tabular-nums font-semibold">
                        {sc ? `${sc.score}/${sc.total} (${pct}%)` : isPass ? 'Pass' : '—'}
                      </td>
                      <td className="px-3.5 py-3 text-right font-bold text-[#92400E]">
                        {isPass || sc ? getGrade(pct) : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 print:hidden">
            <span className="text-[11px] text-[#5C6672]">
              {bn ? 'প্রিন্ট বা PDF হিসেবে ফোনে সেভ করা যাবে' : 'Print or save as PDF anytime'}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#142030] hover:bg-[#1E3A5F] text-xs font-bold text-[#FDE68A] cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              {bn ? 'প্রিন্ট / PDF সেভ' : 'Print / Save PDF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
