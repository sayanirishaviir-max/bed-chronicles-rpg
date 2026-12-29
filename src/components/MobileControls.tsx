import { useRef, useState } from 'react';
import { MessageSquare, MapPin } from 'lucide-react';
import { Language } from '../game/types';

interface MobileControlsProps {
  language: Language;
  canInteract: boolean;
  interactLabel?: string;
  onVectorChange: (dx: number, dy: number) => void;
  onInteract: () => void;
  onOpenMap: () => void;
}

export function MobileControls({
  language,
  canInteract,
  interactLabel,
  onVectorChange,
  onInteract,
  onOpenMap,
}: MobileControlsProps) {
  const padRef = useRef<HTMLDivElement>(null);
  const pointerIdRef = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const maxRadius = 34;

  const updateFromClientPos = (clientX: number, clientY: number) => {
    const pad = padRef.current;
    if (!pad) return;
    const rect = pad.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxRadius) {
      dx = (dx / dist) * maxRadius;
      dy = (dy / dist) * maxRadius;
    }
    setKnob({ x: dx, y: dy });
    const mag = Math.min(1, dist / maxRadius);
    if (mag < 0.08) {
      onVectorChange(0, 0);
    } else {
      onVectorChange(dx / maxRadius, dy / maxRadius);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerIdRef.current = e.pointerId;
    updateFromClientPos(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    e.preventDefault();
    updateFromClientPos(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    pointerIdRef.current = null;
    setKnob({ x: 0, y: 0 });
    onVectorChange(0, 0);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
      {/* Virtual Thumb Joystick (Bottom-Left) */}
      <div
        ref={padRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Movement Joystick"
        className="pointer-events-auto relative h-[104px] w-[104px] rounded-full bg-[#121D29]/55 border border-[#FAF7F0]/30 backdrop-blur-sm touch-none select-none flex items-center justify-center shadow-lg"
      >
        {/* Subtle cardinal direction ticks */}
        <span className="absolute top-2 text-[10px] font-bold text-[#FAF7F0]/55">▲</span>
        <span className="absolute bottom-2 text-[10px] font-bold text-[#FAF7F0]/55">▼</span>
        <span className="absolute left-2.5 text-[10px] font-bold text-[#FAF7F0]/55">◀</span>
        <span className="absolute right-2.5 text-[10px] font-bold text-[#FAF7F0]/55">▶</span>

        <div
          style={{ transform: `translate3d(${knob.x}px, ${knob.y}px, 0)` }}
          className="h-11 w-11 rounded-full bg-[#D9A441]/90 border-2 border-[#FEF3C7] shadow-md transition-transform duration-75 will-change-transform"
        />
      </div>

      {/* Action & Quick Map Thumb Buttons (Bottom-Right) */}
      <div className="pointer-events-auto flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={onOpenMap}
          className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-xl bg-[#121D29]/75 border border-[#FAF7F0]/25 text-xs font-semibold text-[#FAF7F0] backdrop-blur-sm active:scale-95 transition-transform cursor-pointer md:hidden"
        >
          <MapPin className="w-3.5 h-3.5 text-[#D9A441]" />
          {language === 'bn' ? 'রুম ম্যাপ' : 'Rooms'}
        </button>

        <button
          type="button"
          onClick={onInteract}
          disabled={!canInteract}
          className={`inline-flex flex-col items-center justify-center h-[68px] min-w-[78px] px-3 rounded-2xl border-2 font-bold text-xs shadow-lg transition-all cursor-pointer select-none ${
            canInteract
              ? 'bg-[#D9A441] border-[#FEF3C7] text-[#141C24] active:scale-95'
              : 'bg-[#121D29]/45 border-[#FAF7F0]/20 text-[#FAF7F0]/55 cursor-default'
          }`}
        >
          <MessageSquare className="w-5 h-5 mb-0.5" />
          <span className="truncate max-w-[92px]">
            {canInteract
              ? interactLabel || (language === 'bn' ? 'কথা বলো' : 'Talk')
              : language === 'bn'
                ? 'কাজ'
                : 'Action'}
          </span>
        </button>
      </div>
    </div>
  );
}
