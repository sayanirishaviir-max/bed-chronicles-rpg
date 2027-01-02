import { useRef, useState } from 'react';
import { Flower2, RotateCcw, Sparkles, X } from 'lucide-react';
import { sfx } from '../game/audio';
import { Language } from '../game/types';

interface AlpanaPujaModalProps {
  language: Language;
  offeringsCount?: number;
  onOfferPuja: (xp: number) => void;
  onClose: () => void;
}

const ALPANA_COLORS = [
  { id: 'white', hex: '#FFFDF7', label: 'খড়িমাটি' },
  { id: 'gold', hex: '#FACC15', label: 'হলুদ' },
  { id: 'vermilion', hex: '#FB7185', label: 'সিঁদুর' },
  { id: 'marigold', hex: '#FB923C', label: 'গাঁদা' },
];

export function AlpanaPujaModal({
  language,
  offeringsCount = 0,
  onOfferPuja,
  onClose,
}: AlpanaPujaModalProps) {
  const bn = language === 'bn';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);

  const [color, setColor] = useState('#FFFDF7');
  const [strokes, setStrokes] = useState(0);
  const [offered, setOffered] = useState(false);

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return { x: 160, y: 160 };
    const rect = c.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * c.width,
      y: ((e.clientY - rect.top) / rect.height) * c.height,
    };
  };

  // Draw with 8-fold radial symmetry so every finger stroke becomes an authentic Alpana mandala!
  const drawMirrored = (x1: number, y1: number, x2: number, y2: number) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const cx = c.width / 2;
    const cy = c.height / 2;
    const dx1 = x1 - cx;
    const dy1 = y1 - cy;
    const dx2 = x2 - cx;
    const dy2 = y2 - cy;

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((Math.PI * 2 * i) / 8);
      ctx.beginPath();
      ctx.moveTo(dx1, dy1);
      ctx.lineTo(dx2, dy2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  };

  const clearAlpana = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    setStrokes(0);
    setOffered(false);
  };

  const handleOffer = () => {
    if (offered) return;
    setOffered(true);
    sfx.templeBell();
    onOfferPuja(40);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'আলপনা ও পুষ্পাঞ্জলি' : 'Alpana & Pushpanjali'}
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FAF7F0] text-[#142030] border-2 border-[#D9A441] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 bg-[#7C2D12] px-5 py-4 text-white border-b-2 border-[#FACC15]">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#FEF08A] flex items-center gap-2">
              <Flower2 className="h-5 w-5" />
              {bn ? 'আলপনা আঁকা ও পুষ্পাঞ্জলি' : 'Alpana & Flower Offering'}
            </h2>
            <p className="text-xs text-[#FED7AA] tabular-nums">
              {bn ? `মোট অঞ্জলি: ${offeringsCount}` : `Total Offerings: ${offeringsCount}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 space-y-3.5 text-center">
          <p className="text-xs text-[#5C6672]">
            {bn
              ? 'একবার আঙুল টানলেই ৮ দিকে সুন্দর আলপনা ফুটে উঠবে!'
              : 'Draw anywhere — every stroke mirrors 8 ways into a gorgeous Alpana!'}
          </p>

          <div className="relative mx-auto w-[280px] h-[280px] rounded-full bg-[#6B2111] border-4 border-[#D9A441] shadow-inner overflow-hidden">
            {/* Guide rings */}
            <div className="pointer-events-none absolute inset-6 rounded-full border border-dashed border-[#FEF08A]/25" />
            <div className="pointer-events-none absolute inset-16 rounded-full border border-dashed border-[#FEF08A]/20" />
            {offered && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-4xl animate-bounce">
                🌸🌼🌺
              </div>
            )}
            <canvas
              ref={canvasRef}
              width={320}
              height={320}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drawingRef.current = true;
                const pt = getPt(e);
                lastRef.current = pt;
                drawMirrored(pt.x, pt.y, pt.x + 1, pt.y + 1);
                setStrokes((s) => s + 1);
              }}
              onPointerMove={(e) => {
                if (!drawingRef.current || !lastRef.current) return;
                const pt = getPt(e);
                drawMirrored(lastRef.current.x, lastRef.current.y, pt.x, pt.y);
                lastRef.current = pt;
              }}
              onPointerUp={() => {
                drawingRef.current = false;
                lastRef.current = null;
              }}
              onPointerCancel={() => {
                drawingRef.current = false;
                lastRef.current = null;
              }}
              className="relative z-10 w-full h-full cursor-crosshair touch-none"
            />
          </div>

          <div className="flex items-center justify-center gap-2">
            {ALPANA_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={c.label}
                onClick={() => {
                  sfx.click();
                  setColor(c.hex);
                }}
                className={`h-9 w-9 rounded-full border-2 cursor-pointer ${
                  color === c.hex ? 'scale-110 border-[#142030] ring-2 ring-[#D9A441]' : 'border-white'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <button
              type="button"
              onClick={() => {
                sfx.click();
                clearAlpana();
              }}
              className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-lg border border-[#1C242B]/14 bg-white text-xs font-semibold text-[#475569] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {bn ? 'নতুন' : 'Reset'}
            </button>
          </div>

          <button
            type="button"
            disabled={offered}
            onClick={handleOffer}
            className="w-full min-h-[48px] rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:brightness-105 disabled:opacity-60 text-sm font-bold text-white shadow inline-flex items-center justify-center gap-2 cursor-pointer disabled:cursor-default"
          >
            <Sparkles className="h-4 w-4" />
            {offered
              ? bn
                ? 'পুষ্পাঞ্জলি সম্পন্ন! শুভ হোক (+40 XP)'
                : 'Flowers Offered! Blessed (+40 XP)'
              : strokes > 0
                ? bn
                  ? 'সরস্বতী মূর্তিতে পুষ্পাঞ্জলি দাও (+40 XP)'
                  : 'Offer Flowers & Ring Bell (+40 XP)'
                : bn
                  ? 'পুষ্পাঞ্জলি দাও ও ঘণ্টা বাজাও (+40 XP)'
                  : 'Offer Flowers & Ring Bell (+40 XP)'}
          </button>
        </div>
      </div>
    </div>
  );
}
