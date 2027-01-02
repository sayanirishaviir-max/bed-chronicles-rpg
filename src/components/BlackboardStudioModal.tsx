import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eraser, RotateCcw, Sparkles, X } from 'lucide-react';
import { sfx } from '../game/audio';
import { Language } from '../game/types';

interface BlackboardStudioModalProps {
  language: Language;
  onComplete: (xp: number, promptLabel: string) => void;
  onClose: () => void;
}

const CHALK_COLORS = [
  { id: 'white', hex: '#F8FAFC', labelBn: 'সাদা', labelEn: 'White' },
  { id: 'yellow', hex: '#FDE047', labelBn: 'হলুদ', labelEn: 'Yellow' },
  { id: 'sky', hex: '#7DD3FC', labelBn: 'আকাশি', labelEn: 'Sky' },
  { id: 'pink', hex: '#F9A8D4', labelBn: 'গোলাপি', labelEn: 'Pink' },
];

const TEMPLATES = [
  {
    id: 'photo',
    labelBn: 'সালোকসংশ্লেষ',
    labelEn: 'Photosynthesis',
    hintBn: 'সূর্য, পাতা, জল ও CO₂ এঁকে ছাত্রদের বোঝাও!',
    hintEn: 'Draw sun, leaf, water & CO₂ to teach the cycle!',
    bgText: 'সূর্য + জল + CO₂  →  খাদ্য + O₂',
  },
  {
    id: 'water',
    labelBn: 'জলচক্র',
    labelEn: 'Water Cycle',
    hintBn: 'বাষ্পীভবন, মেঘ ও বৃষ্টির তীর এঁকে দেখাও!',
    hintEn: 'Sketch evaporation, cloud & rainfall arrows!',
    bgText: 'নদী → বাষ্প → মেঘ → বৃষ্টি',
  },
  {
    id: 'bangla',
    labelBn: 'বাংলা স্বরবর্ণ',
    labelEn: 'Bengali Script',
    hintBn: 'পরিষ্কার ৪৫° কোণে কল্পনা করে অ, আ, ই, ঈ লেখো।',
    hintEn: 'Practice neat classroom lettering for students.',
    bgText: 'অ   আ   ই   ঈ   উ   ঊ',
  },
  {
    id: 'free',
    labelBn: 'খালি বোর্ড',
    labelEn: 'Blank Board',
    hintBn: 'তোমার পছন্দমতো যেকোনো পাঠ বা ছবি আঁকো!',
    hintEn: 'Draw any lesson diagram freely!',
    bgText: '',
  },
];

export function BlackboardStudioModal({
  language,
  onComplete,
  onClose,
}: BlackboardStudioModalProps) {
  const bn = language === 'bn';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);

  const [color, setColor] = useState('#F8FAFC');
  const [erasing, setErasing] = useState(false);
  const [brushSize, setBrushSize] = useState(5);
  const [templateId, setTemplateId] = useState('photo');
  const [strokeCount, setStrokeCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const activeTemplate = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];

  const clearBoard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
    setSubmitted(false);
  };

  useEffect(() => {
    clearBoard();
  }, [templateId]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getCoords(e);
    lastPtRef.current = pt;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.save();
    if (erasing) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,1)';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, brushSize * 2.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, brushSize * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    setStrokeCount((c) => c + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPtRef.current) return;
    const pt = getCoords(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (erasing) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = brushSize * 4;
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = brushSize;
      ctx.strokeStyle = color;
      ctx.shadowColor = 'rgba(255,255,255,0.22)';
      ctx.shadowBlur = 1.5;
    }
    ctx.beginPath();
    ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();
    lastPtRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPtRef.current = null;
  };

  const handlePresent = () => {
    if (strokeCount < 2 || submitted) return;
    setSubmitted(true);
    sfx.questComplete();
    onComplete(35, bn ? activeTemplate.labelBn : activeTemplate.labelEn);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'ব্ল্যাকবোর্ড পাঠদান অনুশীলন' : 'Blackboard Practice Studio'}
    >
      <div className="w-full max-w-2xl max-h-[94dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#142030] border border-[#C5902E]/65 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 bg-[#142030] px-5 py-3.5 text-white border-b border-[#D9A441]/45">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold text-[#FDE68A]">
              {bn ? 'ব্ল্যাকবোর্ড চক ও ড্রয়িং গেম' : 'Chalkboard Teaching Studio'}
            </h2>
            <p className="text-xs text-[#CBD5E1] truncate">
              {bn ? activeTemplate.hintBn : activeTemplate.hintEn}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করো' : 'Close'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Topic Picker */}
        <div className="flex gap-1.5 overflow-x-auto bg-[#EFE9DC] px-3 py-2 border-b border-[#1C242B]/10">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                sfx.click();
                setTemplateId(t.id);
              }}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                templateId === t.id
                  ? 'bg-[#142030] text-[#FDE68A]'
                  : 'bg-white text-[#1E3A5F] border border-[#1C242B]/10 hover:bg-[#FAF7F0]'
              }`}
            >
              {bn ? t.labelBn : t.labelEn}
            </button>
          ))}
        </div>

        {/* Authentic Green Chalkboard Canvas */}
        <div className="p-3 sm:p-4 space-y-3 bg-[#E9E2D2]">
          <div className="relative rounded-xl border-[10px] border-[#78350F] bg-[#143D2B] shadow-inner overflow-hidden">
            {/* Subtle guide watermark */}
            {activeTemplate.bgText && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center select-none">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-wide text-white/18">
                  {activeTemplate.bgText}
                </span>
              </div>
            )}
            <canvas
              ref={canvasRef}
              width={640}
              height={320}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative z-10 w-full h-[210px] sm:h-[260px] cursor-crosshair touch-none block"
            />
            {/* Wooden Chalk Tray Accent */}
            <div className="h-2.5 w-full bg-gradient-to-b from-[#92400E] to-[#451A03]" />
          </div>

          {/* Chalk Tools Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {CHALK_COLORS.map((c) => {
                const active = !erasing && color === c.hex;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={bn ? c.labelBn : c.labelEn}
                    onClick={() => {
                      sfx.click();
                      setErasing(false);
                      setColor(c.hex);
                    }}
                    className={`h-9 w-9 rounded-full border-2 cursor-pointer transition-transform ${
                      active ? 'scale-110 border-[#142030] ring-2 ring-[#D9A441]' : 'border-white/80'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setErasing((v) => !v);
                }}
                className={`inline-flex items-center gap-1 min-h-[38px] px-3 rounded-lg border text-xs font-bold cursor-pointer ${
                  erasing
                    ? 'bg-[#142030] border-[#D9A441] text-[#FDE68A]'
                    : 'bg-white border-[#1C242B]/14 text-[#1E3A5F]'
                }`}
              >
                <Eraser className="h-3.5 w-3.5" />
                {bn ? 'ডাস্টার' : 'Eraser'}
              </button>
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  clearBoard();
                }}
                className="inline-flex items-center gap-1 min-h-[38px] px-2.5 rounded-lg border border-[#1C242B]/14 bg-white text-xs font-semibold text-[#475569] hover:text-[#DC2626] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {bn ? 'মুছে ফেলো' : 'Clear'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBrushSize((s) => (s === 5 ? 9 : 5))}
                className="min-h-[38px] px-2.5 rounded-lg border border-[#1C242B]/14 bg-white text-xs font-bold text-[#1E3A5F] cursor-pointer"
              >
                {brushSize === 5 ? (bn ? 'সরু চক' : 'Fine') : bn ? 'মোটা চক' : 'Bold'}
              </button>
            </div>
          </div>

          {/* Present Button */}
          <div className="flex items-center justify-between gap-3 pt-1">
            {submitted ? (
              <div className="flex items-center gap-2 text-xs font-bold text-[#065F46]">
                <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                {bn ? 'দারুণ পাঠ উপস্থাপন! ছাত্ররা খুব খুশি (+35 XP)' : 'Great lesson presented! (+35 XP)'}
              </div>
            ) : (
              <span className="text-xs text-[#5C6672]">
                {bn ? 'আঙুল বা মাউস দিয়ে বোর্ডে আঁকো ও লেখো!' : 'Sketch or write on the board with touch or mouse!'}
              </span>
            )}
            <button
              type="button"
              disabled={strokeCount < 2 || submitted}
              onClick={handlePresent}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-45 text-xs font-bold text-white cursor-pointer disabled:cursor-not-allowed shrink-0"
            >
              <Sparkles className="h-4 w-4" />
              {submitted ? (bn ? 'সম্পন্ন ✓' : 'Done ✓') : bn ? 'পাঠ দেখাও (+35 XP)' : 'Present (+35 XP)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
