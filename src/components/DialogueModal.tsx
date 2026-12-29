import { useEffect, useState } from 'react';
import { ChevronRight, Volume2, Square } from 'lucide-react';
import {
  getNpcVoiceGender,
  sfx,
  speakLecture,
  stopLectureSpeech,
  subscribeSpeechState,
} from '../game/audio';
import { DialogueLine, Gender, Language } from '../game/types';

interface DialogueModalProps {
  lines: DialogueLine[];
  language: Language;
  playerGender?: Gender;
  muted?: boolean;
  onFinish: () => void;
}

export function DialogueModal({
  lines,
  language,
  playerGender = 'male',
  muted = false,
  onFinish,
}: DialogueModalProps) {
  const [index, setIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [speechTag, setSpeechTag] = useState('');

  const line = lines[index];
  const fullText = line ? line.text[language] : '';
  const isTyping = visibleChars < fullText.length;
  const lineTag = `dialogue_${index}`;
  const isSpeaking = speechTag === lineTag;

  const lineGender = line
    ? line.speakerId === 'player'
      ? playerGender
      : getNpcVoiceGender(line.speakerName.en || line.speakerId)
    : 'female';

  useEffect(() => {
    const unsub = subscribeSpeechState(setSpeechTag);
    return () => {
      unsub();
      stopLectureSpeech();
    };
  }, []);

  useEffect(() => {
    setVisibleChars(0);
    if (!line || muted) return;
    speakLecture(line.text[language], `dialogue_${index}`, language, lineGender);
  }, [index, language, muted, line, lineGender]);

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
    stopLectureSpeech();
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
              {line.speakerName.en.replace(/^(Mr\.|Mrs\.|Dr\.|Ms\.)\s*/i, '').charAt(0)}
            </div>
          )}

          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-baseline gap-2 flex-wrap min-w-0">
                  <span className="font-display text-base sm:text-lg font-bold text-[#1E3A5F]">
                    {line.speakerName[language]}
                  </span>
                  <span className="text-xs text-[#64748B] font-medium">
                    {line.speakerRole[language]} ·{' '}
                    <span className="font-mono-num">
                      {index + 1}/{lines.length}
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isSpeaking) {
                      stopLectureSpeech();
                    } else if (!muted) {
                      speakLecture(fullText, lineTag, language, lineGender);
                    }
                  }}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold border cursor-pointer shrink-0 ${
                    isSpeaking
                      ? 'bg-[#9A3412] text-white border-[#9A3412]'
                      : 'bg-white text-[#1E3A5F] border-[#D6CEBC] hover:border-[#1E3A5F]'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-2.5 h-2.5" /> Stop
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3 h-3" /> Listen
                    </>
                  )}
                </button>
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
