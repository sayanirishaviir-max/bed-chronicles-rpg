import { useRef, useState } from 'react';
import {
  Camera,
  Check,
  Gamepad2,
  HelpCircle,
  Keyboard,
  LogOut,
  Monitor,
  MousePointerClick,
  Navigation,
  Settings,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ControlMode, GraphicsQuality, PlayerSave } from '../game/types';

interface SettingsModalProps {
  save: PlayerSave;
  onUpdate: (patch: Partial<PlayerSave>) => void;
  onReplayIntro: () => void;
  onSaveAndLogout: () => void;
  onClose: () => void;
}

const CONTROL_OPTIONS: {
  id: ControlMode;
  label: string;
  desc: string;
  icon: typeof Gamepad2;
}[] = [
  { id: 'joystick', label: 'Joystick', desc: 'ভার্চুয়াল জয়স্টিক (মোবাইল)', icon: Gamepad2 },
  { id: 'dpad', label: 'D-Pad', desc: '৪-দিকের অ্যারো বাটন', icon: Navigation },
  { id: 'tap', label: 'Tap Walk', desc: 'স্ক্রিনে ট্যাপ করে হাঁটো', icon: MousePointerClick },
  { id: 'keyboard', label: 'Keyboard', desc: 'শুধু WASD / Arrow কী', icon: Keyboard },
];

const GRAPHICS_OPTIONS: { id: GraphicsQuality; label: string; desc: string }[] = [
  { id: 'low', label: 'Low', desc: 'হালকা ও দ্রুত (পুরোনো ফোনে সেরা)' },
  { id: 'medium', label: 'Medium', desc: 'সুষম মান ও স্মুথ FPS' },
  { id: 'high', label: 'High', desc: 'সম্পূর্ণ আলো, বৃষ্টি ও কণা এফেক্ট' },
];

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('File read failed'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas error'));
          return;
        }
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.fillStyle = '#18222F';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function SettingsModal({
  save,
  onUpdate,
  onReplayIntro,
  onSaveAndLogout,
  onClose,
}: SettingsModalProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [photoStatus, setPhotoStatus] = useState<string>('');
  const controlMode: ControlMode = save.controlMode || 'joystick';
  const graphicsQuality: GraphicsQuality = save.graphicsQuality || 'high';
  const sfxEnabled = save.sfxEnabled ?? true;
  const voiceEnabled = save.voiceEnabled ?? true;

  const handlePhotoPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      setPhotoStatus('শুধুমাত্র PNG বা JPG ছবি আপলোড করো।');
      return;
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onUpdate({ customPhotoDataUrl: dataUrl });
      setPhotoStatus('তোমার নিজের ছবি সেভ হয়েছে!');
    } catch {
      setPhotoStatus('ছবিটি লোড করা যায়নি, অন্য ছবি চেষ্টা করো।');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121A]/80 p-3 sm:p-5 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#D9A441]/45 bg-[#FAF7F0] text-[#18222F] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#18222F] px-5 py-4 text-[#FAF7F0]">
          <div className="flex items-center gap-2.5">
            <Settings className="h-5 w-5 text-[#D9A441]" />
            <div>
              <h2 className="text-base sm:text-lg font-bold leading-tight">Settings</h2>
              <p className="text-[11px] text-[#FAF7F0]/70">
                কন্ট্রোল, গ্রাফিক্স, সাউন্ড, ছবি ও লগ-আউট নিয়ন্ত্রণ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Settings"
            className="rounded-xl p-2 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* 1. Profile Photo Upload */}
          <section className="rounded-2xl border border-[#18222F]/12 bg-white p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-[#D9A441] bg-[#18222F] flex items-center justify-center text-[#F5D280] font-bold text-xl">
                {save.customPhotoDataUrl ? (
                  <img
                    src={save.customPhotoDataUrl}
                    alt={save.playerName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (save.playerName || 'S').charAt(0).toUpperCase()
                )}
              </div>
              <div className="flex-1 min-w-[160px]">
                <h3 className="text-sm font-bold text-[#18222F]">My Photo (নিজের ছবি)</h3>
                <p className="text-xs text-[#475569] mt-0.5">
                  তোমার নিজের ছবি লাগাও। College ID ({save.rollNumber}) ও পাসওয়ার্ড লক করা থাকে।
                </p>
                {photoStatus && (
                  <p className="mt-1 text-xs font-semibold text-emerald-700">{photoStatus}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={handlePhotoPick}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9A441] px-3.5 py-2 text-xs font-bold text-[#141C24] hover:brightness-105 cursor-pointer"
                >
                  <Camera className="w-4 h-4" /> Upload
                </button>
                {save.customPhotoDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onUpdate({ customPhotoDataUrl: '' });
                      setPhotoStatus('ছবি সরানো হয়েছে।');
                    }}
                    aria-label="Remove Photo"
                    className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* 2. Control Mode */}
          <section className="space-y-2.5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#18222F]">
              <Gamepad2 className="w-4 h-4 text-[#D9A441]" /> Control Mode
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CONTROL_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = controlMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ controlMode: opt.id })}
                    className={`flex flex-col items-center gap-1 rounded-2xl border p-3 text-center transition-all cursor-pointer ${
                      active
                        ? 'border-[#18222F] bg-[#18222F] text-[#F5D280] shadow-md'
                        : 'border-[#18222F]/15 bg-white text-[#18222F] hover:border-[#D9A441]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-bold">{opt.label}</span>
                    <span className={`text-[10px] leading-tight ${active ? 'text-white/75' : 'text-[#64748B]'}`}>
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Joystick & Walking Speed Slider */}
            <div className="rounded-2xl border border-[#18222F]/12 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-[#18222F]">
                    {save.language === 'bn' ? 'হাঁটা ও জয়স্টিকের গতি (Speed)' : 'Joystick & Walking Speed'}
                  </h4>
                  <p className="text-[11px] text-[#64748B]">
                    {save.language === 'bn'
                      ? 'নিজের সুবিধা মতো হাঁটার গতি কমাও বা বাড়াও।'
                      : 'Adjust movement speed to your comfort.'}
                  </p>
                </div>
                <span className="text-sm font-bold font-mono-num tabular-nums text-[#92400E] shrink-0">
                  {(save.moveSpeed ?? 1).toFixed(1)}×
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.0}
                step={0.1}
                value={save.moveSpeed ?? 1}
                onChange={(e) => onUpdate({ moveSpeed: Number(e.target.value) })}
                aria-label="Movement speed"
                className="w-full accent-[#D9A441] cursor-pointer h-2"
              />
              <div className="grid grid-cols-3 gap-2">
                {[
                  { val: 0.7, bn: 'ধীরে (0.7×)', en: 'Slow (0.7×)' },
                  { val: 1.0, bn: 'স্বাভাবিক (1.0×)', en: 'Normal (1.0×)' },
                  { val: 1.5, bn: 'দ্রুত (1.5×)', en: 'Fast (1.5×)' },
                ].map((preset) => {
                  const isActive = Math.abs((save.moveSpeed ?? 1) - preset.val) < 0.05;
                  return (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => onUpdate({ moveSpeed: preset.val })}
                      className={`min-h-[38px] rounded-xl border text-[11px] font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#18222F] border-[#18222F] text-[#FDE68A]'
                          : 'bg-[#FAF7F0] border-[#18222F]/12 text-[#334155] hover:border-[#D9A441]'
                      }`}
                    >
                      {save.language === 'bn' ? preset.bn : preset.en}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Graphics Quality */}
          <section className="space-y-2.5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#18222F]">
              <Monitor className="w-4 h-4 text-[#D9A441]" /> Graphics Quality
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              {GRAPHICS_OPTIONS.map((opt) => {
                const active = graphicsQuality === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ graphicsQuality: opt.id })}
                    className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-md'
                        : 'border-[#18222F]/15 bg-white text-[#18222F] hover:border-emerald-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{opt.label}</span>
                      {active && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <p className={`mt-1 text-[10px] leading-tight ${active ? 'text-white/85' : 'text-[#64748B]'}`}>
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 4. Audio Controls */}
          <section className="space-y-2.5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#18222F]">
              {save.muted ? (
                <VolumeX className="w-4 h-4 text-rose-600" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#D9A441]" />
              )}
              Audio & Voice
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onUpdate({ muted: !save.muted })}
                className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-xs font-bold cursor-pointer ${
                  !save.muted
                    ? 'border-[#18222F]/20 bg-white text-[#18222F]'
                    : 'border-rose-300 bg-rose-50 text-rose-700'
                }`}
              >
                <span>Master Sound</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] ${!save.muted ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-200 text-rose-800'}`}>
                  {!save.muted ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onUpdate({ sfxEnabled: !sfxEnabled })}
                className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-xs font-bold cursor-pointer ${
                  sfxEnabled
                    ? 'border-[#18222F]/20 bg-white text-[#18222F]'
                    : 'border-slate-300 bg-slate-100 text-slate-600'
                }`}
              >
                <span>Game SFX</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] ${sfxEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}`}>
                  {sfxEnabled ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onUpdate({ voiceEnabled: !voiceEnabled })}
                className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-xs font-bold cursor-pointer ${
                  voiceEnabled
                    ? 'border-[#18222F]/20 bg-white text-[#18222F]'
                    : 'border-slate-300 bg-slate-100 text-slate-600'
                }`}
              >
                <span>Bengali Voice</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] ${voiceEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}`}>
                  {voiceEnabled ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </section>

          {/* 5. Instructions & Save/Logout */}
          <section className="flex flex-wrap items-center justify-between gap-3 border-t border-[#18222F]/10 pt-4">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-xl border border-[#18222F]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#18222F] hover:bg-[#18222F]/5 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-[#D9A441]" /> Guide / Instructions
            </button>

            <button
              type="button"
              onClick={onSaveAndLogout}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Save & Log Out
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
