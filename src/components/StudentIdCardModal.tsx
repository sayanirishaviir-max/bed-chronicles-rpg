import { BadgeCheck, Download, ShieldCheck, Sparkles, X } from 'lucide-react';
import { getAvatarPreset } from '../game/avatars';
import { Language, PlayerSave } from '../game/types';

interface StudentIdCardModalProps {
  save: PlayerSave;
  language: Language;
  wearingUniform: boolean;
  idCheckedToday: boolean;
  onClose: () => void;
}

export function StudentIdCardModal({
  save,
  language,
  wearingUniform,
  idCheckedToday,
  onClose,
}: StudentIdCardModalProps) {
  const bn = language === 'bn';
  const curSem = save.currentSemester || 1;
  const trustedBonds = Object.values(save.npcBonds || {}).filter((v) => v >= 45).length;
  const preset = getAvatarPreset(save.avatarId, save.gender);
  const rank =
    save.level >= 8
      ? bn
        ? 'প্রধান শিক্ষক প্রার্থী'
        : 'Master Trainee'
      : save.level >= 4
        ? bn
          ? 'আত্মবিশ্বাসী শিক্ষক'
          : 'Rising Educator'
        : bn
          ? 'নবীন প্রশিক্ষণার্থী'
          : 'Trainee Teacher';

  const handleDownloadCard = () => {
    const c = document.createElement('canvas');
    c.width = 600;
    c.height = 380;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    // Cream card background
    ctx.fillStyle = '#FAF7F0';
    ctx.fillRect(0, 0, c.width, c.height);

    // Outer gold border
    ctx.strokeStyle = '#D9A441';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, c.width - 8, c.height - 8);

    // Header navy banner
    ctx.fillStyle = '#142030';
    ctx.fillRect(8, 8, c.width - 16, 86);
    ctx.fillStyle = '#D9A441';
    ctx.fillRect(8, 94, c.width - 16, 4);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FDE68A';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('WBUTTEPA / BSAEU AFFILIATED · OFFICIAL STUDENT PASS', c.width / 2, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Purba Medinipur B.Ed. College', c.width / 2, 62);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '12px sans-serif';
    ctx.fillText('Balughata Road, Chaitanyapur, P.S. Sutahata · PIN 721645', c.width / 2, 82);

    // Avatar monogram circle
    ctx.save();
    ctx.beginPath();
    ctx.arc(110, 200, 56, 0, Math.PI * 2);
    ctx.fillStyle = preset.appearance.top === '#F8FAFC' ? '#1E3A5F' : preset.appearance.top;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#D9A441';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(save.playerName.slice(0, 1).toUpperCase(), 110, 202);
    ctx.restore();

    // Student details
    ctx.textAlign = 'left';
    ctx.fillStyle = '#142030';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(save.playerName, 195, 148);
    ctx.fillStyle = '#92400E';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(rank, 195, 172);

    const rows: Array<[string, string]> = [
      ['Roll / ID', save.rollNumber || 'PMBED-01'],
      ['Semester', `Semester ${curSem} (B.Ed.)`],
      ['Session', save.session || '2025–2027'],
      ['Progress', `${save.xp} XP · Level ${save.level} · ${trustedBonds} Bonds`],
    ];
    rows.forEach(([k, v], i) => {
      const y = 208 + i * 28;
      ctx.fillStyle = '#5C6672';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(k, 195, y);
      ctx.fillStyle = '#142030';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(v, 295, y);
    });

    // Footer strip
    ctx.fillStyle = '#EFE9DC';
    ctx.fillRect(8, 326, c.width - 16, 46);
    ctx.strokeStyle = 'rgba(28,36,43,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(8, 326);
    ctx.lineTo(c.width - 8, 326);
    ctx.stroke();

    ctx.fillStyle = wearingUniform && idCheckedToday ? '#065F46' : '#92400E';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      wearingUniform && idCheckedToday ? 'Verified at Gate ✓' : 'Official Student Identity Card',
      28,
      354
    );

    ctx.fillStyle = '#142030';
    ctx.textAlign = 'right';
    ctx.fillText('Principal · Purba Medinipur B.Ed. College', c.width - 28, 354);

    const link = document.createElement('a');
    link.download = `pmbed_id_${(save.rollNumber || 'card').replace(/[^a-zA-Z0-9_-]/g, '')}.png`;
    link.href = c.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'স্টুডেন্ট আইডি কার্ড' : 'Student ID Card'}
    >
      <div className="relative w-full max-w-[360px]">
        <button
          type="button"
          onClick={onClose}
          aria-label={bn ? 'বন্ধ করো' : 'Close'}
          className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Golden Lanyard Strap */}
        <div className="mx-auto h-6 w-20 rounded-t-lg bg-gradient-to-b from-[#B45309] to-[#D9A441] shadow-md flex items-center justify-center">
          <div className="h-2.5 w-10 rounded-full bg-[#090F17]/70" />
        </div>

        {/* Official Printed Card */}
        <div className="rounded-2xl bg-[#FAF7F0] text-[#142030] border-2 border-[#D9A441] shadow-2xl overflow-hidden">
          {/* College Crest Header */}
          <div className="bg-[#142030] px-4 py-3.5 text-center border-b-2 border-[#D9A441]">
            <p className="text-[10px] font-semibold tracking-widest uppercase text-[#FDE68A]">
              WBUTTEPA / BSAEU Affiliated
            </p>
            <h2 className="font-display text-base font-bold text-white leading-tight mt-0.5">
              Purba Medinipur B.Ed. College
            </h2>
            <p className="text-[10px] text-[#CBD5E1] mt-0.5">
              Balughata Road, Chaitanyapur · PIN 721645
            </p>
          </div>

          {/* Card Body */}
          <div className="p-5 flex flex-col items-center text-center gap-3.5">
            {/* Student Portrait */}
            <div className="relative">
              <div className="h-24 w-24 rounded-full border-4 border-[#D9A441] bg-[#E2E8F0] overflow-hidden shadow-md flex items-center justify-center">
                {save.customPhotoDataUrl ? (
                  <img
                    src={save.customPhotoDataUrl}
                    alt={save.playerName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="h-full w-full flex items-center justify-center text-3xl font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${preset.appearance.top === '#F8FAFC' ? '#1E3A5F' : preset.appearance.top}, #142030)`,
                    }}
                  >
                    {save.playerName.slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>
              {idCheckedToday && (
                <div
                  title={bn ? 'আজকের আইডি যাচাই সম্পন্ন' : 'Verified Today'}
                  className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#059669] text-white border-2 border-[#FAF7F0] shadow"
                >
                  <BadgeCheck className="h-4 w-4" />
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#142030] leading-tight">
                {save.playerName}
              </h3>
              <p className="text-xs font-semibold text-[#92400E] mt-0.5">{rank}</p>
            </div>

            {/* Key Official Details */}
            <div className="w-full rounded-xl bg-white border border-[#1C242B]/10 divide-y divide-[#1C242B]/8 text-left text-xs">
              <div className="flex items-center justify-between px-3.5 py-2">
                <span className="text-[#5C6672]">{bn ? 'রোল / আইডি' : 'Roll / ID'}</span>
                <span className="font-mono font-bold text-[#142030] tabular-nums">
                  {save.rollNumber || 'PMBED-01'}
                </span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2">
                <span className="text-[#5C6672]">{bn ? 'সেমিস্টার' : 'Semester'}</span>
                <span className="font-bold text-[#142030] tabular-nums">
                  {bn ? `সেম ${curSem} (B.Ed.)` : `Sem ${curSem} (B.Ed.)`}
                </span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2">
                <span className="text-[#5C6672]">{bn ? 'সেশন' : 'Session'}</span>
                <span className="font-bold text-[#142030] tabular-nums">
                  {save.session || '2025–2027'}
                </span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2">
                <span className="text-[#5C6672]">{bn ? 'আর্নড XP / সম্পর্ক' : 'XP / Bonds'}</span>
                <span className="font-bold text-[#0F766E] tabular-nums flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-[#D97706]" />
                  {save.xp} XP · {trustedBonds} ★
                </span>
              </div>
            </div>

            {/* Live Security Status Strip */}
            <div
              className={`w-full rounded-xl px-3.5 py-2.5 flex items-center justify-center gap-2 text-xs font-bold border ${
                wearingUniform && idCheckedToday
                  ? 'bg-[#ECFDF5] border-[#059669]/45 text-[#065F46]'
                  : 'bg-[#FFFBEB] border-[#D9A441]/45 text-[#92400E]'
              }`}
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>
                {wearingUniform && idCheckedToday
                  ? bn
                    ? 'ড্রেস ও আইডি গেটে যাচাইকৃত ✓'
                    : 'Uniform & ID Verified ✓'
                  : !wearingUniform
                    ? bn
                      ? 'হস্টেল থেকে কলেজ ড্রেস পরো'
                      : 'Put on uniform at Hostel'
                    : bn
                      ? 'গেটে Security Kaku-কে আইডি দেখাও'
                      : 'Show ID to Security Kaku'}
              </span>
            </div>
          </div>

          {/* Signature Footer with PNG Download */}
          <div className="bg-[#EFE9DC] px-4 py-2.5 flex items-center justify-between gap-2 text-[10px] font-semibold text-[#5C6672] border-t border-[#1C242B]/10">
            <button
              type="button"
              onClick={handleDownloadCard}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#142030] hover:bg-[#1E3A5F] px-2.5 py-1.5 text-[11px] font-bold text-[#FDE68A] cursor-pointer transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              {bn ? 'কার্ড ডাউনলোড' : 'Download PNG'}
            </button>
            <span className="text-[#142030] font-bold">Principal · PMBED</span>
          </div>
        </div>
      </div>
    </div>
  );
}
