import { BookOpen, Compass, Footprints, Play } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets';

interface GameIntroModalProps {
  studentName: string;
  onFinish: () => void;
}

export function GameIntroModal({ studentName, onFinish }: GameIntroModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B121C]/78 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-[#C5902E]/50 bg-[#FAF7F0] text-[#18222F] shadow-2xl overflow-hidden">
        <div className="relative h-44 w-full overflow-hidden bg-[#142030]">
          <img
            src={GAME_ASSETS.courtyardScene}
            alt="Purba Medinipur B.Ed. College Courtyard"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111C28]/92 via-[#111C28]/30 to-transparent" />
          <div className="absolute bottom-3.5 inset-x-5 text-white">
            <p className="text-[11px] font-medium text-[#FDE68A]">
              Purba Medinipur B.Ed. College
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-bold tracking-tight">
              স্বাগতম, {studentName || 'বন্ধু'}!
            </h2>
          </div>
        </div>

        <div className="px-6 py-5 space-y-3.5">
          <p className="text-xs leading-relaxed text-[#475569]">
            একই সাথে ক্যাম্পাসে ঘুরে বেড়াও, আর গল্পের মতো মজার সিদ্ধান্ত নিয়ে B.Ed. শেখো:
          </p>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DC] text-[#1E3A5F]">
              <Footprints className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#18222F]">১. ক্যাম্পাসে ঘুরে দেখো</h3>
              <p className="text-xs leading-relaxed text-[#5C6672]">
                জয়স্টিক বা WASD দিয়ে হাঁটো। সেটিংস থেকে গতি কমানো-বাড়ানো যাবে।
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DC] text-[#1E3A5F]">
              <BookOpen className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#18222F]">২. গল্পের ক্লাস ও বাস্তব সিদ্ধান্ত</h3>
              <p className="text-xs leading-relaxed text-[#5C6672]">
                প্রতি ২ মিনিটে ঘণ্টা বাজবে — ৪টি সহজ গল্পের কার্ড ও মজার ক্লাসরুম চ্যালেঞ্জ!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DC] text-[#1E3A5F]">
              <Compass className="h-[18px] w-[18px]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#18222F]">৩. আটকে গেলে "আজকের দিন" বা "যাও →"</h3>
              <p className="text-xs leading-relaxed text-[#5C6672]">
                এক ট্যাপেই পরের মিশন, ক্লাস বা NCTE ক্যাম্পাস ম্যাপে পৌঁছে যাবে।
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onFinish}
            className="mt-2 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#142030] hover:bg-[#1E3A5F] active:scale-[0.99] text-[#FDE68A] text-sm font-bold transition-all cursor-pointer"
          >
            <Play className="h-4 w-4 fill-current" />
            ক্যাম্পাসে প্রবেশ করো
          </button>
        </div>
      </div>
    </div>
  );
}
