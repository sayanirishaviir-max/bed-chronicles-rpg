import { useState } from 'react';
import { Building2, Compass, Layers, MapPin, X } from 'lucide-react';
import { BlueprintRoom, CAMPUS_LANDMARKS, NCTE_ROOMS } from '../game/world3d/collegePlan';

interface BuildingPlanModalProps {
  currentFloor: 0 | 1 | 2;
  onSelectRoom: (room: BlueprintRoom) => void;
  onSelectLandmark: (x: number, z: number, floor: 0 | 1 | 2) => void;
  onClose: () => void;
}

/**
 * Interactive NCTE College Architectural Blueprint Modal:
 * Inspect GF / 1F / 2F floor plans + full site plan, then click ANY room to jump straight there in 3D!
 */
export function BuildingPlanModal({
  currentFloor,
  onSelectRoom,
  onSelectLandmark,
  onClose,
}: BuildingPlanModalProps) {
  const [tab, setTab] = useState<0 | 1 | 2 | 'site'>(currentFloor);

  const floorRooms = tab === 'site' ? [] : NCTE_ROOMS.filter((r) => r.floor === tab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090F17]/82 p-3 sm:p-5">
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#13202D] text-[#FAF7F0] border-2 border-[#D9A441]/80 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#0E1924] border-b border-white/10">
          <div className="min-w-0">
            <h3 className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#FDE68A] truncate">
              <Building2 className="w-4 h-4 text-[#FACC15] shrink-0" />
              Purba Medinipur B.Ed. College · NCTE Architectural Plan
            </h3>
            <p className="text-[11px] text-[#CBD5E1]">
              যেকোনো ফ্লোর বা রুমে ক্লিক করলে সরাসরি ৩ডি-তে সেখানে চলে যাবে · U-Shaped 3-Storey Campus
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close blueprint"
            className="h-9 w-9 rounded-lg flex items-center justify-center bg-white/10 hover:bg-white/20 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Floor Tabs */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#101C28] border-b border-white/10 overflow-x-auto">
          <Layers className="w-4 h-4 text-[#FDE047] shrink-0 mr-1" />
          {([
            { id: 0, label: 'Ground Floor (GF) · Admin & Staff' },
            { id: 1, label: '1st Floor (1F) · Library & Labs' },
            { id: 2, label: '2nd Floor (2F) · Hall & Studio' },
            { id: 'site', label: 'Full Campus Site Plan' },
          ] as const).map((t) => (
            <button
              key={String(t.id)}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-[#D9A441] text-[#141C24]'
                  : 'bg-white/10 text-[#E2E8F0] hover:bg-white/20'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-4 overflow-y-auto flex-1">
          {tab === 'site' ? (
            <div className="space-y-3">
              <div className="rounded-xl bg-[#0D1F18] border border-white/15 p-3 text-xs text-[#CBD5E1]">
                <svg viewBox="-65 -38 130 82" className="w-full h-56 sm:h-64 rounded-lg bg-[#142A20]">
                  {/* Balughata Highway */}
                  <rect x="-65" y="30" width="130" height="10" fill="#334155" />
                  <line x1="-65" y1="35" x2="65" y2="35" stroke="#F8FAFC" strokeDasharray="3 3" strokeWidth="0.6" />
                  <text x="0" y="36.8" textAnchor="middle" fill="#FEF08A" fontSize="3.2" fontWeight="bold">BALUGHATA ROAD · CHAITANYAPUR</text>
                  {/* U-Shaped College */}
                  <path d="M-28 -33 H28 V-6 H14 V-19 H-14 V-6 H-28 Z" fill="#9A3412" stroke="#FDE68A" strokeWidth="0.7" />
                  <text x="0" y="-25.5" textAnchor="middle" fill="#FEF9C3" fontSize="3.4" fontWeight="bold">U-SHAPED 3-FLOOR COLLEGE</text>
                  {/* Inner Quad */}
                  <rect x="-13" y="-18" width="26" height="12" fill="#475569" stroke="#94A3B8" strokeWidth="0.4" />
                  <text x="0" y="-11.5" textAnchor="middle" fill="#E2E8F0" fontSize="2.5">ASSEMBLY QUAD</text>
                  {/* Sports Court */}
                  <rect x="-56" y="-16" width="22" height="18" fill="#15803D" stroke="#F8FAFC" strokeWidth="0.6" />
                  <text x="-45" y="-6.5" textAnchor="middle" fill="#FFFFFF" fontSize="2.6" fontWeight="bold">SPORTS</text>
                  {/* Hostel */}
                  <rect x="36" y="-14" width="20" height="18" fill="#7C2D12" stroke="#FDE047" strokeWidth="0.6" />
                  <text x="46" y="-4.5" textAnchor="middle" fill="#FEF08A" fontSize="2.6" fontWeight="bold">HOSTEL</text>
                  {/* Canteen */}
                  <rect x="-50" y="12" width="16" height="11" fill="#B45309" stroke="#FEF08A" strokeWidth="0.5" />
                  <text x="-42" y="18.3" textAnchor="middle" fill="#FEF9C3" fontSize="2.3" fontWeight="bold">CANTEEN</text>
                  {/* Parking */}
                  <rect x="-22" y="19" width="14" height="7" fill="#0F766E" stroke="#99F6E4" strokeWidth="0.5" />
                  <text x="-15" y="23.3" textAnchor="middle" fill="#FFFFFF" fontSize="2.1" fontWeight="bold">PARKING</text>
                  {/* Fountain, Saraswati, Flag */}
                  <circle cx="0" cy="16" r="3.6" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="0.5" />
                  <circle cx="-20" cy="14" r="2.6" fill="#F472B6" />
                  <circle cx="20" cy="14" r="2.6" fill="#FF9933" />
                </svg>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {CAMPUS_LANDMARKS.map((lm) => (
                  <button
                    key={lm.id}
                    type="button"
                    onClick={() => {
                      onSelectLandmark(lm.x, lm.z, lm.floor);
                      onClose();
                    }}
                    className="flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 px-3 py-2.5 text-left text-xs font-bold text-[#FAF7F0] cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                    <span className="truncate">{lm.nameBn}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Interactive Architectural Floor Plan SVG */}
              <div className="rounded-xl bg-[#0D1620] border border-[#D9A441]/40 p-2.5">
                <svg viewBox="-30 -16.5 60 30" className="w-full h-56 sm:h-64 rounded-lg bg-[#162230]">
                  {/* Corridor spine */}
                  <path d="M-28 -15 H28 V12 H14 V-2 H-14 V12 H-28 Z" fill="#1E293B" stroke="#94A3B8" strokeWidth="0.35" />
                  {/* Twin Staircases */}
                  <rect x="-10.2" y="-14.2" width="3.8" height="8.2" fill="#334155" stroke="#FDE047" strokeWidth="0.35" />
                  <text x="-8.3" y="-9.6" textAnchor="middle" fill="#FDE047" fontSize="1.4" fontWeight="bold">STAIR W</text>
                  <rect x="6.4" y="-14.2" width="3.8" height="8.2" fill="#334155" stroke="#FDE047" strokeWidth="0.35" />
                  <text x="8.3" y="-9.6" textAnchor="middle" fill="#FDE047" fontSize="1.4" fontWeight="bold">STAIR E</text>
                  {/* Open Inner Courtyard Label */}
                  <text x="0" y="5.5" textAnchor="middle" fill="#64748B" fontSize="2.2" fontWeight="bold">
                    {tab === 0 ? 'PORTICO & QUAD ↑' : 'OPEN TO BELOW'}
                  </text>
                  {/* Clickable Rooms */}
                  {floorRooms.map((r) => {
                    const w = r.x2 - r.x1;
                    const h = r.z2 - r.z1;
                    const cx = (r.x1 + r.x2) / 2;
                    const cy = (r.z1 + r.z2) / 2;
                    return (
                      <g
                        key={r.id}
                        className="cursor-pointer"
                        onClick={() => {
                          onSelectRoom(r);
                          onClose();
                        }}
                      >
                        <rect
                          x={r.x1}
                          y={r.z1}
                          width={w}
                          height={h}
                          rx="0.6"
                          fill={r.color}
                          fillOpacity="0.88"
                          stroke="#FEF08A"
                          strokeWidth="0.28"
                        />
                        <text x={cx} y={cy - 0.3} textAnchor="middle" fill="#FFFFFF" fontSize="1.48" fontWeight="bold">
                          {r.nameEn.slice(0, 18)}
                        </text>
                        <text x={cx} y={cy + 1.55} textAnchor="middle" fill="#FEF08A" fontSize="1.15">
                          {r.sizeNote}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Room Quick-Jump Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {floorRooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      onSelectRoom(r);
                      onClose();
                    }}
                    className="rounded-xl bg-white/5 hover:bg-white/15 border border-white/12 p-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#FEF08A] truncate">{r.nameBn}</span>
                      <span className="text-[10px] font-mono-num text-[#94A3B8] shrink-0">{r.sizeNote}</span>
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold text-white truncate">{r.nameEn}</div>
                    <p className="mt-1 text-[10px] text-[#CBD5E1] line-clamp-2 leading-relaxed">{r.descBn}</p>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#5EEAD4]">
                      <Compass className="w-3 h-3" /> Go to Room →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
