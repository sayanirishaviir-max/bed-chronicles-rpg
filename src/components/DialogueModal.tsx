import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { sfx } from '../game/audio';
import { DialogueLine, Language } from '../game/types';

interface DialogueModalProps {
  lines: DialogueLine[];
  language: Language;
  onFinish: () => void;
}

export function DialogueModal({ lines, language, onFinish }: DialogueModalProps) {
  const [index, setIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);

  const line = lines[index];
  const fullText = line ? line.text[language] : '';
  const isTyping = visibleChars < fullText.length;

  useEffect(() => {
    setVisibleChars(0);
  }, [index, language]);

  useEffect(() => {
    if (!isTyping) return;
    const timer = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev + 2 >= fullText.length) {
          window.clearInterval(timer);
          return fullText.length;
        }
        return prev + 2;
      });
    }, 18);
    return () => window.clearInterval(timer);
  }, [fullText, isTyping]);

  if (!line) return null;

  const handleAdvance = () => {
    if (isTyping) {
      setVisibleChars(fullText.length);
      return;
    }
    sfx.talk();
    if (index + 1 < lines.length) {
      setIndex(index + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-[#0A1018]/45 p-3 sm:p-6"
      onClick={handleAdvance}
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
          handleAdvance();
        }}
        className="w-full max-w-3xl rounded-2xl bg-[#FAF7F0] text-[#1C242B] border-2 border-[#C5902E] shadow-2xl overflow-hidden cursor-pointer"
      >
        <div className="flex items-stretch gap-3 sm:gap-5 p-4 sm:p-5">
          {line.portrait ? (
            <img
              src={line.portrait}
              alt={line.speakerName[language]}
              referrerPolicy="no-referrer"
              className="h-20 w-20 sm:h-28 sm:w-28 rounded-xl object-cover object-top shrink-0 border border-[#C5902E]/40 bg-[#1E293B]"
            />
          ) : (
            <div className="h-20 w-20 sm:h-28 sm:w-28 rounded-xl shrink-0 bg-[#1E3A5F] text-[#FEF3C7] flex items-center justify-center font-display text-2xl font-bold border border-[#C5902E]/40">
              {line.speakerName.en.charAt(0)}
            </div>
          )}

          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <span className="font-display text-base sm:text-lg font-bold text-[#1E3A5F]">
                  {line.speakerName[language]}
                </span>
                <span className="text-xs text-[#64748B] font-medium">
                  {line.speakerRole[language]} · <span className="font-mono-num">{index + 1}/{lines.length}</span>
                </span>
              </div>

              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#1C242B]">
                {fullText.slice(0, visibleChars)}
                {isTyping && <span className="inline-block w-1.5 h-4 ml-0.5 bg-[#C5902E] align-middle" />}
              </p>
            </div>

            <div className="mt-3 flex justify-end">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9A3412]">
                {isTyping
                  ? language === 'bn'
                    ? 'ট্যাপ করো'
                    : 'Tap'
                  : index + 1 < lines.length
                    ? language === 'bn'
                      ? 'পরবর্তী'
                      : 'Next'
                    : language === 'bn'
                      ? 'শুরু করো'
                      : 'Continue'}
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
