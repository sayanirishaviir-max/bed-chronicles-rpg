import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AVATAR_PRESETS, AvatarPreset } from '../game/avatars';
import { drawCharacter } from '../game/renderer';
import { Gender, Language } from '../game/types';

interface CharacterSelectProps {
  language: Language;
  onBack: () => void;
  onConfirm: (name: string, rollNumber: string, gender: Gender, avatarId: string) => void;
}

function AvatarCanvasPreview({ preset, selected }: { preset: AvatarPreset; selected: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 112;
    const h = 118;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, w, h);

    // Subtle warm studio vignette behind character
    const grad = ctx.createRadialGradient(w / 2, h * 0.48, 8, w / 2, h * 0.48, 62);
    if (selected) {
      grad.addColorStop(0, 'rgba(217, 164, 65, 0.28)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    } else {
      grad.addColorStop(0, 'rgba(148, 163, 184, 0.14)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h - 18);
    ctx.scale(1.18, 1.18);
    drawCharacter(ctx, 0, 0, 'down', 0, false, preset.appearance, undefined, undefined, 0, false);
    ctx.restore();
  }, [preset, selected]);

  return (
    <canvas
      ref={ref}
      className="w-full h-full block"
      aria-hidden="true"
    />
  );
}

export function CharacterSelect({ language, onBack, onConfirm }: CharacterSelectProps) {
  const [avatarId, setAvatarId] = useState<string>(AVATAR_PRESETS[0].id);
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('BED-2026-001');
  const [error, setError] = useState('');

  const selectedPreset = AVATAR_PRESETS.find((p) => p.id === avatarId) || AVATAR_PRESETS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRoll = rollNumber.trim();
    if (!cleanRoll) {
      setError(
        language === 'bn'
          ? 'অনুগ্রহ করে তোমার রোল নম্বর লেখো।'
          : 'Please enter your university roll number.'
      );
      return;
    }
    const cleanName = name.trim();
    if (!cleanName) {
      setError(
        language === 'bn'
          ? 'অনুগ্রহ করে তোমার নাম লেখো।'
          : 'Please enter your student name.'
      );
      return;
    }
    onConfirm(cleanName, cleanRoll.toUpperCase(), selectedPreset.gender, selectedPreset.id);
  };

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-[#15202B] text-[#FAF7F0] flex flex-col">
      <div className="max-w-3xl w-full mx-auto px-4 py-6 sm:px-8 sm:py-10 flex-1 flex flex-col justify-center">
        <button
          type="button"
          onClick={onBack}
          className="self-start inline-flex items-center gap-2 min-h-[40px] px-2 text-sm text-[#CBD5E1] hover:text-[#FAF7F0] mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'bn' ? 'পিছনে যাও' : 'Back'}
        </button>

        <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#FAF7F0] text-balance">
          {language === 'bn'
            ? 'তোমার অ্যাভাটার ও রোল নম্বর বেছে নাও'
            : 'Choose Your Avatar & Roll Number'}
        </h2>
        <p className="mt-1.5 text-sm text-[#CBD5E1]">
          {language === 'bn'
            ? 'পছন্দের অ্যাভাটারটি নির্বাচন করে নিচে তোমার নাম ও রোল নম্বর লেখো।'
            : 'Pick any avatar below, then enter your name and university roll number.'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* 8 crisp articulated avatar options — NO names underneath! */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {AVATAR_PRESETS.map((preset) => {
              const selected = avatarId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-label={`Avatar option ${preset.id}`}
                  aria-pressed={selected}
                  onClick={() => {
                    setAvatarId(preset.id);
                    setError('');
                  }}
                  className={`relative aspect-square rounded-2xl overflow-hidden border transition-all cursor-pointer flex items-center justify-center ${
                    selected
                      ? 'border-[#D9A441] bg-[#1E3145] ring-2 ring-[#D9A441]/55 scale-[1.02]'
                      : 'border-[#FAF7F0]/15 bg-[#1B2836] hover:border-[#FAF7F0]/40'
                  }`}
                >
                  <AvatarCanvasPreview preset={preset} selected={selected} />
                  {selected && (
                    <span className="absolute top-2.5 right-2.5 h-6 w-6 rounded-full bg-[#D9A441] text-[#141C24] flex items-center justify-center shadow">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Student Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-semibold text-[#FDE68A] mb-1.5">
                {language === 'bn' ? 'শিক্ষার্থীর নাম (বাধ্যতামূলক)' : 'Student Name (Required)'}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder={language === 'bn' ? 'তোমার পুরো নাম লেখো' : 'Enter your full name'}
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#0F1821] border border-[#FAF7F0]/20 text-sm text-[#FAF7F0] placeholder:text-[#64748B] focus:outline-none focus:border-[#D9A441]"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-[#FDE68A] mb-1.5">
                {language === 'bn' ? 'রোল নম্বর (বাধ্যতামূলক)' : 'Roll Number (Required)'}
              </span>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => {
                  setRollNumber(e.target.value);
                  setError('');
                }}
                placeholder="BED-2026-042"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#0F1821] border border-[#FAF7F0]/20 text-sm font-mono-num text-[#FAF7F0] placeholder:text-[#64748B] focus:outline-none focus:border-[#D9A441]"
              />
            </label>
          </div>

          {error && <p className="text-xs font-medium text-[#FCA5A5]">{error}</p>}

          <div className="pt-1 flex justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 rounded-xl bg-[#D9A441] text-[#141C24] text-sm sm:text-base font-bold hover:bg-[#E8B857] active:scale-[0.98] transition-all cursor-pointer"
            >
              {language === 'bn' ? 'ক্যাম্পাসে প্রবেশ করো' : 'Enter Campus'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
