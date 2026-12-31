import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  MessageSquare,
  MapPin,
  MousePointerClick,
} from 'lucide-react';
import { ControlMode, Language } from '../game/types';

interface MobileControlsProps {
  language: Language;
  controlMode?: ControlMode;
  canInteract: boolean;
  interactLabel?: string;
  onVectorChange: (dx: number, dy: number) => void;
  onInteract: () => void;
  onOpenMap: () => void;
}

export function MobileControls({
  language,
  controlMode = 'joystick',
  canInteract,
  interactLabel,
  onVectorChange,
  onInteract,
  onOpenMap,
}: MobileControlsProps) {
  const padRef = useRef<HTMLDivElement>(null);
  const pointerIdRef = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const [activeDir, setActiveDir] = useState<string | null>(null);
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

  const startDpad = (dir: string, dx: number, dy: number) => (e: React.PointerEvent) => {
    e.preventDefault();
    setActiveDir(dir);
    onVectorChange(dx, dy);
  };

  const stopDpad = () => {
    setActiveDir(null);
    onVectorChange(0, 0);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
      {/* Left Movement Control Area */}
      <div className="pointer-events-auto">
        {controlMode === 'joystick' && (
          <div
            ref={padRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Movement Joystick"
            className="relative h-[104px] w-[104px] rounded-full bg-[#121D29]/55 border border-[#FAF7F0]/30 backdrop-blur-sm touch-none select-none flex items-center justify-center shadow-lg"
          >
            <span className="absolute top-2 text-[10px] font-bold text-[#FAF7F0]/55">▲</span>
            <span className="absolute bottom-2 text-[10px] font-bold text-[#FAF7F0]/55">▼</span>
            <span className="absolute left-2.5 text-[10px] font-bold text-[#FAF7F0]/55">◀</span>
            <span className="absolute right-2.5 text-[10px] font-bold text-[#FAF7F0]/55">▶</span>
            <div
              style={{ transform: `translate3d(${knob.x}px, ${knob.y}px, 0)` }}
              className="h-11 w-11 rounded-full bg-[#D9A441]/90 border-2 border-[#FEF3C7] shadow-md transition-transform duration-75 will-change-transform"
            />
          </div>
        )}

        {controlMode === 'dpad' && (
          <div className="grid grid-cols-3 gap-1.5 select-none touch-none">
            <div />
            <button
              type="button"
              aria-label="Walk Up"
              onPointerDown={startDpad('up', 0, -1)}
              onPointerUp={stopDpad}
              onPointerCancel={stopDpad}
              onPointerLeave={stopDpad}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-sm shadow-md cursor-pointer ${
                activeDir === 'up'
                  ? 'bg-[#D9A441] border-[#FEF3C7] text-[#141C24]'
                  : 'bg-[#121D29]/70 border-[#FAF7F0]/30 text-[#FAF7F0]'
              }`}
            >
              <ArrowUp className="w-5 h-5" />
            </button>
            <div />
            <button
              type="button"
              aria-label="Walk Left"
              onPointerDown={startDpad('left', -1, 0)}
              onPointerUp={stopDpad}
              onPointerCancel={stopDpad}
              onPointerLeave={stopDpad}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-sm shadow-md cursor-pointer ${
                activeDir === 'left'
                  ? 'bg-[#D9A441] border-[#FEF3C7] text-[#141C24]'
                  : 'bg-[#121D29]/70 border-[#FAF7F0]/30 text-[#FAF7F0]'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Walk Down"
              onPointerDown={startDpad('down', 0, 1)}
              onPointerUp={stopDpad}
              onPointerCancel={stopDpad}
              onPointerLeave={stopDpad}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-sm shadow-md cursor-pointer ${
                activeDir === 'down'
                  ? 'bg-[#D9A441] border-[#FEF3C7] text-[#141C24]'
                  : 'bg-[#121D29]/70 border-[#FAF7F0]/30 text-[#FAF7F0]'
              }`}
            >
              <ArrowDown className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Walk Right"
              onPointerDown={startDpad('right', 1, 0)}
              onPointerUp={stopDpad}
              onPointerCancel={stopDpad}
              onPointerLeave={stopDpad}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border backdrop-blur-sm shadow-md cursor-pointer ${
                activeDir === 'right'
                  ? 'bg-[#D9A441] border-[#FEF3C7] text-[#141C24]'
                  : 'bg-[#121D29]/70 border-[#FAF7F0]/30 text-[#FAF7F0]'
              }`}
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {controlMode === 'tap' && (
          <div className="pointer-events-none inline-flex items-center gap-2 rounded-xl bg-[#121D29]/70 border border-[#FAF7F0]/25 px-3 py-2 text-[11px] font-semibold text-[#FAF7F0] backdrop-blur-sm">
            <MousePointerClick className="w-4 h-4 text-[#D9A441]" />
            <span>স্ক্রিনে ট্যাপ করে হাঁটো</span>
          </div>
        )}

        {controlMode === 'keyboard' && (
          <div className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#121D29]/65 border border-[#FAF7F0]/20 px-2.5 py-1.5 text-[10px] font-semibold text-[#FAF7F0]/80 backdrop-blur-sm">
            WASD / Arrows • E Talk
          </div>
        )}
      </div>

      {/* Action & Quick Map Thumb Buttons (Bottom-Right) */}
      <div className="pointer-events-auto flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={onOpenMap}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#121D29]/75 border border-[#FAF7F0]/25 text-xs font-semibold text-[#FAF7F0] backdrop-blur-sm active:scale-95 transition-transform cursor-pointer md:hidden"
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
