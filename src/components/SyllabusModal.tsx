import { useState } from 'react';
import {
  X,
  ScrollText,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Award,
  FileSpreadsheet,
  Printer,
  BookOpen,
  GraduationCap,
} from 'lucide-react';
import { sfx } from '../game/audio';
import {
  computeOfficialMarks,
  MICRO_TEACHING_SKILLS,
  OPTIONAL_COURSES_1411,
  SEMESTER_SYLLABUS,
} from '../game/syllabusData';
import { SYLLABUS_LESSONS } from '../game/syllabusLessons';
import { getSemesterRoomFacultyMap } from '../game/scheduleData';
import { PlayerSave, Semester } from '../game/types';

export function SyllabusModal({
  save,
  onSelectOptionalCourse,
  onToggleMicroSkill,
  onOpenCertificate,
  onOpenSheets,
  onMasterLesson,
  onClose,
}: {
  save: PlayerSave;
  onSelectOptionalCourse: (courseId: string) => void;
  onToggleMicroSkill: (skillId: string) => void;
  onOpenCertificate: () => void;
  onOpenSheets: () => void;
  onMasterLesson?: (lessonId: string, xp: number) => void;
  onClose: () => void;
}) {
  const lang = save.language;
  const [tab, setTab] = useState<'syllabus' | 'learn' | 'micro' | 'marksheet'>('learn');
  const [activeSem, setActiveSem] = useState<Semester>((save.currentSemester || 1) as Semester);
  const [quizChoice, setQuizChoice] = useState<Record<string, number>>({});
  const masteredIds = save.masteredLessonIds || [];

  const semDef = SEMESTER_SYLLABUS[activeSem];
  const marks = computeOfficialMarks(save);
  const microDone = save.microSkillsDone || [];
  const selectedOptId = save.optionalCourseId || 'opt_guidance';
  const selectedOpt = OPTIONAL_COURSES_1411.find((o) => o.id === selectedOptId) || OPTIONAL_COURSES_1411[2];
  const ldCount = Math.min(60, save.learningDesignsCount ?? (save.govtSchoolDoneIds || []).length * 12);
  const outreachCount = (save.outreachDoneIds || []).length;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0B121B]/75 p-2.5 sm:p-5 backdrop-blur-[2px]">
      <div className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-2xl bg-[#FAF7F0] text-[#1C242B] border border-[#C5902E]/70 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 bg-[#172636] text-[#FAF7F0] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <ScrollText className="w-5 h-5 text-[#D9A441] shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-bold truncate">
                {lang === 'bn'
                  ? 'WBUTTEPA বি.এড. সিলেবাস ও মার্কশিট'
                  : 'WBUTTEPA B.Ed. Curriculum & Marksheet'}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#CBD5E1] font-mono-num truncate">
                {marks.grandTotal}/2000 {lang === 'bn' ? 'নম্বর' : 'Marks'} · {marks.totalCredits}/80 {lang === 'bn' ? 'ক্রেডিট' : 'Credits'} · {ldCount}/60 LD · {microDone.length}/5 {lang === 'bn' ? 'মাইক্রো-স্কিল' : 'Micro-Skills'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="h-10 w-10 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Tabs */}
        <div className="flex items-center gap-1.5 px-3 sm:px-5 py-2.5 bg-[#EFE9DC] border-b border-[#DFD6C2] overflow-x-auto shrink-0">
          {(
            [
              {
                id: 'learn',
                icon: GraduationCap,
                label: lang === 'bn' ? `শিখো (${masteredIds.length}/${SYLLABUS_LESSONS.length})` : `Learn (${masteredIds.length}/${SYLLABUS_LESSONS.length})`,
              },
              {
                id: 'syllabus',
                icon: BookOpen,
                label: lang === 'bn' ? 'সিলেবাস (সেম ১–৪)' : 'Syllabus (Sem I–IV)',
              },
              {
                id: 'micro',
                icon: ClipboardCheck,
                label: lang === 'bn' ? 'মাইক্রো-টিচিং (৫টি দক্ষতা)' : 'Micro-Teaching (5 Skills)',
              },
              {
                id: 'marksheet',
                icon: Award,
                label: lang === 'bn' ? '২০০০ নম্বরের মার্কশিট' : '2000-Mark Sheet',
              },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  sfx.click();
                  setTab(t.id);
                }}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  tab === t.id
                    ? 'bg-[#1E3A5F] text-[#FAF7F0]'
                    : 'text-[#475569] hover:bg-[#E2D9C5]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto scroll-parchment p-3.5 sm:p-6 space-y-5">
          {/* ==================== TAB 0: INTERACTIVE B.Ed. LESSONS ==================== */}
          {tab === 'learn' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {([1, 2, 3, 4] as Semester[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        sfx.click();
                        setActiveSem(s);
                      }}
                      className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
                        activeSem === s
                          ? 'bg-[#C5902E] border-[#B45309] text-[#141C24]'
                          : 'bg-white border-[#D6CEBC] text-[#334155] hover:bg-[#F5EFE6]'
                      }`}
                    >
                      Sem {s}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-bold text-[#0F766E]">
                  Mastered: {masteredIds.length}/{SYLLABUS_LESSONS.length} (+20 XP each)
                </span>
              </div>

              <div className="space-y-4">
                {SYLLABUS_LESSONS.filter((l) => l.semester === activeSem).map((lesson) => {
                  const isMastered = masteredIds.includes(lesson.id);
                  const chosen = quizChoice[lesson.id];
                  const answeredRight = chosen === lesson.correctIndex;
                  return (
                    <article
                      key={lesson.id}
                      className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                        isMastered
                          ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                          : 'bg-white border-[#D6CEBC]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <span className="inline-block text-[10px] font-mono-num font-bold px-2 py-0.5 rounded bg-[#1E3A5F] text-[#FDE68A]">
                            {lesson.courseCode}
                          </span>
                          <h4 className="font-display text-base font-bold text-[#14202E] mt-1">
                            {lesson.titleBn}
                          </h4>
                          <p className="text-[11px] font-semibold text-[#64748B]">{lesson.titleEn}</p>
                        </div>
                        {isMastered && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857] bg-white border border-[#6EE7B7] px-2.5 py-1 rounded-full">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed">
                        {lesson.summaryBn}
                      </p>

                      <ul className="space-y-1.5 text-xs text-[#334155] list-disc pl-5">
                        {lesson.keyPointsBn.map((pt, i) => (
                          <li key={i} className="leading-relaxed">
                            {pt}
                          </li>
                        ))}
                      </ul>

                      <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3 py-2 text-xs text-[#92400E]">
                        <span className="font-bold">শ্রেণিকক্ষে প্রয়োগ: </span>
                        {lesson.classroomExampleBn}
                      </div>

                      <div className="pt-2 border-t border-[#E5DEC9] space-y-2">
                        <p className="text-xs font-bold text-[#1E3A5F]">
                          কুইক চেক: {lesson.checkQuestionBn}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {lesson.optionsBn.map((opt, idx) => {
                            const isPicked = chosen === idx;
                            const isRightOpt = idx === lesson.correctIndex;
                            const showState = typeof chosen === 'number' || isMastered;
                            let cls = 'bg-[#FAF7F0] border-[#D6CEBC] text-[#1C242B] hover:border-[#C5902E]';
                            if (showState && isRightOpt) {
                              cls = 'bg-[#D1FAE5] border-[#059669] text-[#064E3B] font-bold';
                            } else if (isPicked && !isRightOpt) {
                              cls = 'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]';
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setQuizChoice((prev) => ({ ...prev, [lesson.id]: idx }));
                                  if (idx === lesson.correctIndex) {
                                    sfx.correct();
                                    if (!isMastered && onMasterLesson) {
                                      onMasterLesson(lesson.id, 20);
                                    }
                                  } else {
                                    sfx.wrong();
                                  }
                                }}
                                className={`min-h-[38px] px-3 py-2 rounded-xl border text-left text-xs cursor-pointer transition-colors ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {typeof chosen === 'number' && !answeredRight && (
                          <p className="text-[11px] font-semibold text-[#B91C1C]">
                            আবার চেষ্টা করো! উপরের পয়েন্টগুলো আরেকবার দেখে নাও।
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================== TAB 1: SYLLABUS ==================== */}
          {tab === 'syllabus' && (
            <>
              {/* Semester Picker */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {([1, 2, 3, 4] as Semester[]).map((s) => {
                    const passed = save.semExamsPassed.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          sfx.click();
                          setActiveSem(s);
                        }}
                        className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
                          activeSem === s
                            ? 'bg-[#C5902E] border-[#B45309] text-[#141C24]'
                            : passed
                              ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]'
                              : 'bg-white border-[#D6CEBC] text-[#334155] hover:bg-[#F5EFE6]'
                        }`}
                      >
                        {lang === 'bn' ? `সেমিস্টার ${s}` : `Sem ${s}`}
                        {passed ? ' ✓' : ''}
                      </button>
                    );
                  })}
                </div>
                <div className="text-xs font-mono-num font-bold text-[#1E3A5F]">
                  {lang === 'bn'
                    ? `পূর্ণমান ৫০০ · ক্রেডিট ২০`
                    : `Full Marks 500 · Credit 20`}
                </div>
              </div>

              {/* Semester Summary Strip */}
              <div className="rounded-xl bg-white border border-[#D6CEBC] p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1E3A5F]">
                    {lang === 'bn'
                      ? `সেমিস্টার ${activeSem}-এর শিক্ষকমণ্ডলী (প্রতি সেমিস্টারে পরিবর্তিত)`
                      : `Semester ${activeSem} Faculty Roster (Rotates Every Semester)`}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    Librarian Fixed
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 text-[11px]">
                  {[
                    { room: 'Room 101', fac: getSemesterRoomFacultyMap(activeSem).prof_aparna },
                    { room: 'Psych Lab', fac: getSemesterRoomFacultyMap(activeSem).dr_bose },
                    { room: 'ICT Lab', fac: getSemesterRoomFacultyMap(activeSem).mr_roy },
                    { room: 'Inclusive Rm', fac: getSemesterRoomFacultyMap(activeSem).ms_banerjee },
                    { room: 'Exam Hall', fac: getSemesterRoomFacultyMap(activeSem).exam_controller },
                    { room: 'Science Lab', fac: getSemesterRoomFacultyMap(activeSem).prof_partha },
                    { room: 'Auditorium', fac: getSemesterRoomFacultyMap(activeSem).dr_sampa },
                    { room: 'Music Studio', fac: getSemesterRoomFacultyMap(activeSem).didi_madhumita },
                    { room: 'Sports Ground', fac: getSemesterRoomFacultyMap(activeSem).coach_biplab },
                    { room: 'Library (Fixed)', fac: getSemesterRoomFacultyMap(activeSem).mrs_dutta },
                  ].map((item) => (
                    <div
                      key={item.room}
                      className="flex items-center justify-between gap-2 rounded-lg bg-[#FAF7F0] border border-[#E5DEC9] px-2.5 py-1.5"
                    >
                      <span className="font-semibold text-[#64748B] truncate">{item.room}</span>
                      <span className="font-bold text-[#1E3A5F] truncate">{item.fac?.name.en}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Semester Summary Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
                  <div className="font-mono-num text-base font-bold text-[#1E3A5F]">
                    {semDef.theoryMarks}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {activeSem === 3
                      ? lang === 'bn'
                        ? 'তত্ত্ব + ইন্টার্নশিপ'
                        : 'Theory + Internship'
                      : lang === 'bn'
                        ? `তত্ত্ব (${semDef.theoryCredits} Cr)`
                        : `Theory (${semDef.theoryCredits} Cr)`}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
                  <div className="font-mono-num text-base font-bold text-[#9A3412]">
                    {semDef.practicumMarks}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {lang === 'bn'
                      ? `প্র্যাকটিকাম (${semDef.practicumCredits} Cr)`
                      : `Practicum (${semDef.practicumCredits} Cr)`}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
                  <div className="font-mono-num text-base font-bold text-[#0F766E]">
                    {semDef.theoryInternal + semDef.practicumInternal}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {lang === 'bn' ? 'অভ্যন্তরীণ (Internal)' : 'Internal Total'}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
                  <div className="font-mono-num text-base font-bold text-[#14202E]">
                    {semDef.theoryExternal + semDef.practicumExternal}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {lang === 'bn' ? 'বাহ্যিক (External)' : 'External Total'}
                  </div>
                </div>
              </div>

              {/* Theoretical / Internship Table */}
              <section className="rounded-xl bg-white border border-[#D6CEBC] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#1E3A5F] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span>
                    {activeSem === 3
                      ? lang === 'bn'
                        ? 'তত্ত্ব ও বিদ্যালয় ইন্টার্নশিপ (THEORETICAL & INTERNSHIP)'
                        : 'THEORETICAL & SCHOOL INTERNSHIP'
                      : lang === 'bn'
                        ? 'তত্ত্বীয় পত্রসমূহ (THEORETICAL)'
                        : 'THEORETICAL COURSES'}
                  </span>
                  <span className="font-mono-num text-[#FDE68A]">
                    {semDef.theoryHours} {lang === 'bn' ? 'ঘণ্টা' : 'hrs'}
                    {semDef.internshipHours
                      ? ` + ${semDef.internshipHours} ${lang === 'bn' ? 'ইন্টার্নশিপ ঘণ্টা' : 'intern hrs'}`
                      : ''}{' '}
                    · {semDef.theoryMarks} {lang === 'bn' ? 'নম্বর' : 'Marks'}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#F5EFE6] border-b border-[#D6CEBC] text-left text-[#475569]">
                        <th className="py-2 px-3 font-bold">{lang === 'bn' ? 'কোড' : 'Code'}</th>
                        <th className="py-2 px-3 font-bold">{lang === 'bn' ? 'বিষয়ের নাম' : 'Course Name'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'পূর্ণমান' : 'Marks'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'ক্রেডিট' : 'Cr'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'ঘণ্টা' : 'Hrs'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'অভ্যন্তরীণ' : 'Int'}</th>
                        <th className="py-2 px-3 font-bold text-right">{lang === 'bn' ? 'বাহ্যিক' : 'Ext'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE9DC] tabular-nums">
                      {semDef.theoryCourses.map((c) => (
                        <tr key={c.code} className="hover:bg-[#FAF7F0]">
                          <td className="py-2.5 px-3 font-mono-num font-bold text-[#1E3A5F] whitespace-nowrap">
                            {c.code}
                          </td>
                          <td className="py-2.5 px-3 text-[#14202E]">
                            <div className="font-semibold">{c.name[lang]}</div>
                            {c.note && (
                              <div className="text-[10px] text-[#9A3412] mt-0.5">{c.note[lang]}</div>
                            )}
                          </td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num font-semibold">{c.fullMarks}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num">{c.credit}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num text-[#64748B]">{c.hours}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num text-[#0F766E]">
                            {c.internalMarks === 0 ? '—' : c.internalMarks}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono-num font-semibold">
                            {c.externalMarks}
                            {c.internalMarks === 0 ? '*' : ''}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-[#EFE9DC]/70 font-bold text-[#14202E]">
                        <td className="py-2 px-3" colSpan={2}>
                          {lang === 'bn' ? 'মোট (তত্ত্ব)' : 'TOTAL (THEORY)'}
                        </td>
                        <td className="py-2 px-2.5 text-right font-mono-num">{semDef.theoryMarks}</td>
                        <td className="py-2 px-2.5 text-right font-mono-num">{semDef.theoryCredits}</td>
                        <td className="py-2 px-2.5 text-right font-mono-num">
                          {semDef.theoryHours + (semDef.internshipHours || 0)}
                        </td>
                        <td className="py-2 px-2.5 text-right font-mono-num text-[#0F766E]">
                          {semDef.theoryInternal}
                        </td>
                        <td className="py-2 px-3 text-right font-mono-num">{semDef.theoryExternal}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Practicum / Engagement with the Field Table */}
              <section className="rounded-xl bg-white border border-[#D6CEBC] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#7C2D12] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span>
                    {lang === 'bn'
                      ? 'প্র্যাকটিকাম ও ফিল্ড ওয়ার্ক (Internal ৪০% / External ৬০%)'
                      : 'PRACTICUM & ENGAGEMENT WITH THE FIELD (40% Int / 60% Ext)'}
                  </span>
                  <span className="font-mono-num text-[#FDE68A]">
                    {semDef.practicumHours} {lang === 'bn' ? 'ঘণ্টা' : 'hrs'} · {semDef.practicumMarks}{' '}
                    {lang === 'bn' ? 'নম্বর' : 'Marks'}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#F5EFE6] border-b border-[#D6CEBC] text-left text-[#475569]">
                        <th className="py-2 px-3 font-bold">{lang === 'bn' ? 'কোড' : 'Code'}</th>
                        <th className="py-2 px-3 font-bold">{lang === 'bn' ? 'কার্যক্রমের নাম' : 'Activity'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'পূর্ণমান' : 'Marks'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'ক্রেডিট' : 'Cr'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'ঘণ্টা' : 'Hrs'}</th>
                        <th className="py-2 px-2.5 font-bold text-right">{lang === 'bn' ? 'অভ্যন্তরীণ' : 'Int'}</th>
                        <th className="py-2 px-3 font-bold text-right">{lang === 'bn' ? 'বাহ্যিক' : 'Ext'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE9DC] tabular-nums">
                      {semDef.practicumCourses.map((c) => (
                        <tr key={`p_${c.code}`} className="hover:bg-[#FAF7F0]">
                          <td className="py-2.5 px-3 font-mono-num font-bold text-[#9A3412] whitespace-nowrap">
                            {c.code}
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-[#14202E]">{c.name[lang]}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num font-semibold">{c.fullMarks}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num">{c.credit}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num text-[#64748B]">{c.hours}</td>
                          <td className="py-2.5 px-2.5 text-right font-mono-num text-[#0F766E]">
                            {c.internalMarks}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono-num font-semibold">
                            {c.externalMarks}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-[#EFE9DC]/70 font-bold text-[#14202E]">
                        <td className="py-2 px-3" colSpan={2}>
                          {lang === 'bn' ? 'মোট (প্র্যাকটিকাম)' : 'TOTAL (PRACTICUM)'}
                        </td>
                        <td className="py-2 px-2.5 text-right font-mono-num">{semDef.practicumMarks}</td>
                        <td className="py-2 px-2.5 text-right font-mono-num">{semDef.practicumCredits}</td>
                        <td className="py-2 px-2.5 text-right font-mono-num">{semDef.practicumHours}</td>
                        <td className="py-2 px-2.5 text-right font-mono-num text-[#0F766E]">
                          {semDef.practicumInternal}
                        </td>
                        <td className="py-2 px-3 text-right font-mono-num">{semDef.practicumExternal}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Sem III: 3 External Examiner Files & 60 Learning Designs Tracker */}
              {activeSem === 3 && semDef.examinerFiles && (
                <section className="rounded-xl bg-[#ECFDF5] border border-[#6EE7B7] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#065F46]">
                      {lang === 'bn'
                        ? 'বাহ্যিক পরীক্ষকের ৩টি আবশ্যিক ফাইল (সেমিস্টার ৩)'
                        : '3 Mandatory External Examiner Files (Semester III)'}
                    </h4>
                    <span className="font-mono-num text-xs font-bold text-[#047857]">
                      {ldCount}/60 {lang === 'bn' ? 'লার্নিং ডিজাইন' : 'Learning Designs'}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white overflow-hidden border border-[#A7F3D0]">
                    <div
                      className="h-full bg-[#059669] transition-all"
                      style={{ width: `${Math.min(100, Math.round((ldCount / 60) * 100))}%` }}
                    />
                  </div>
                  <ul className="space-y-2 text-xs text-[#064E3B]">
                    {semDef.examinerFiles.map((file, idx) => {
                      const done =
                        idx === 0
                          ? ldCount >= 60
                          : idx === 1
                            ? save.semExamsPassed.includes(3)
                            : outreachCount >= 4;
                      return (
                        <li key={idx} className="flex items-start gap-2">
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#6EE7B7] shrink-0 mt-0.5" />
                          )}
                          <span className={done ? 'font-bold' : ''}>
                            ({String.fromCharCode(97 + idx)}) {file[lang]}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="text-[11px] text-[#047857]">
                    {lang === 'bn'
                      ? 'প্রতিটি সরকারি স্কুল পাঠদান বা সহ-পাঠ্যক্রমিক কাজে +১২টি লার্নিং ডিজাইন (৫×১২ = ৬০টি) যুক্ত হবে।'
                      : 'Each Govt. School teaching/co-curricular activity logs +12 Learning Designs (5 × 12 = 60).'}
                  </p>
                </section>
              )}

              {/* Sem IV: Course 1.4.11 Optional Course Picker */}
              {activeSem === 4 && (
                <section className="rounded-xl bg-[#FFFBEB] border border-[#D9A441] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-[#92400E]">
                      {lang === 'bn'
                        ? 'কোর্স 1.4.11 — ঐচ্ছিক বিষয় নির্বাচন করো (৬টির মধ্যে ১টি)*'
                        : 'Course 1.4.11 — Select Your Optional Course (1 of 6)*'}
                    </h4>
                    <span className="text-[11px] font-semibold text-[#B45309]">
                      {lang === 'bn' ? 'নির্বাচিত:' : 'Selected:'} {selectedOpt.name[lang]}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {OPTIONAL_COURSES_1411.map((opt) => {
                      const active = selectedOptId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            sfx.click();
                            onSelectOptionalCourse(opt.id);
                          }}
                          className={`min-h-[42px] px-3.5 py-2 rounded-lg border text-left text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                              : 'bg-white border-[#E5D3A8] text-[#14202E] hover:border-[#C5902E]'
                          }`}
                        >
                          <span>
                            ({opt.numeral}) {opt.name[lang]}
                          </span>
                          {active && <CheckCircle2 className="w-4 h-4 text-[#FDE047] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}

          {/* ==================== TAB 2: MICRO-TEACHING SIMULATION ==================== */}
          {tab === 'micro' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#EFE9DC] border border-[#D6CEBC] p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-[#14202E]">
                    {lang === 'bn'
                      ? 'সিমুলেশন মোডে মাইক্রো-টিচিং (৫টি দক্ষতা ও ২৫টি উপাদান)'
                      : 'Micro-Teaching Through Simulation Mode (5 Skills · 25 Components)'}
                  </h4>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {lang === 'bn'
                      ? 'প্রতিটি দক্ষতা প্রথমবার অনুশীলন সম্পূর্ণ করলে +৪০ XP ও +১৫ Cr পাবে।'
                      : 'Mark each skill practiced after reviewing its 5 components to earn +40 XP & +15 Cr.'}
                  </p>
                </div>
                <span className="font-mono-num text-sm font-bold text-[#1E3A5F]">
                  {microDone.length}/{MICRO_TEACHING_SKILLS.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {MICRO_TEACHING_SKILLS.map((skill) => {
                  const done = microDone.includes(skill.id);
                  return (
                    <div
                      key={skill.id}
                      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                        done
                          ? 'bg-[#ECFDF5] border-[#6EE7B7]'
                          : 'bg-white border-[#D6CEBC]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="font-display text-sm font-bold text-[#1E3A5F]">
                            {skill.title[lang]}
                          </h5>
                          {done && (
                            <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                          )}
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#334155]">
                          {skill.components.map((comp, idx) => (
                            <li key={idx} className="leading-snug">
                              {comp[lang]}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleMicroSkill(skill.id)}
                        className={`w-full min-h-[40px] rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                          done
                            ? 'bg-[#059669] text-white hover:bg-[#047857]'
                            : 'bg-[#1E3A5F] text-white hover:bg-[#274B7A]'
                        }`}
                      >
                        {done
                          ? lang === 'bn'
                            ? 'অনুশীলন সম্পন্ন ✓'
                            : 'Practiced ✓'
                          : lang === 'bn'
                            ? 'অনুশীলন সম্পন্ন চিহ্নিত করো (+40 XP)'
                            : 'Mark Practiced (+40 XP)'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================== TAB 3: LIVE 2000-MARK SHEET ==================== */}
          {tab === 'marksheet' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#172636] text-[#FAF7F0] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#FDE68A]">
                    {lang === 'bn'
                      ? 'দুই বছরের বি.এড. কোর্স (WBUTTEPA)'
                      : 'TWO-YEAR B.ED. PROGRAMME (WBUTTEPA)'}
                  </p>
                  <h4 className="font-display text-lg sm:text-xl font-bold mt-0.5">
                    {save.playerName} · <span className="font-mono-num text-[#93C5FD]">ID: {save.rollNumber}</span>
                  </h4>
                  <p className="text-xs text-[#CBD5E1] mt-1 font-mono-num">
                    Session {save.session || '2025-2027'} · Sem {save.currentSemester || 1} · Optional: {selectedOpt.name.en}
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#FDE047]">
                    {marks.grandTotal}/{marks.grandMax}
                  </div>
                  <div className="text-xs text-[#CBD5E1]">
                    {Math.round((marks.grandTotal / marks.grandMax) * 100)}% · {marks.totalCredits}/{marks.maxCredits}{' '}
                    {lang === 'bn' ? 'ক্রেডিট' : 'Credits'}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#D6CEBC] overflow-x-auto">
                <table className="w-full min-w-[480px] text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F5EFE6] border-b border-[#D6CEBC] text-left text-[#475569]">
                      <th className="py-2.5 px-3 font-bold">{lang === 'bn' ? 'সেমিস্টার' : 'Semester'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'তত্ত্ব / ইন্টার্নশিপ' : 'Theory / Intern'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'প্র্যাকটিকাম' : 'Practicum'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'মোট / ৫০০' : 'Total / 500'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'ক্রেডিট' : 'Credits'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'অবস্থা' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE9DC] tabular-nums">
                    {marks.rows.map((r) => (
                      <tr key={r.semester}>
                        <td className="py-3 px-3 font-bold text-[#14202E]">
                          {lang === 'bn' ? `সেমিস্টার ${r.semester}` : `Semester ${r.semester}`}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-num">
                          {r.theoryEarned}/{r.theoryMax}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-num">
                          {r.practicumEarned}/{r.practicumMax}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-num font-bold text-[#1E3A5F]">
                          {r.totalEarned}/{r.totalMax}
                        </td>
                        <td className="py-3 px-3 text-right font-mono-num">
                          {r.creditsEarned}/{r.creditsMax}
                        </td>
                        <td
                          className={`py-3 px-3 text-right font-bold text-xs ${
                            r.passed ? 'text-[#059669]' : 'text-[#92400E]'
                          }`}
                        >
                          {r.passed
                            ? lang === 'bn'
                              ? 'উত্তীর্ণ'
                              : 'PASSED'
                            : lang === 'bn'
                              ? 'চলমান'
                              : 'IN PROGRESS'}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#EFE9DC]/80 font-bold text-[#14202E]">
                      <td className="py-3 px-3" colSpan={3}>
                        {lang === 'bn' ? 'সর্বমোট (৪টি সেমিস্টার)' : 'GRAND TOTAL (4 SEMESTERS)'}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num text-[#1E3A5F]">
                        {marks.grandTotal}/2000
                      </td>
                      <td className="py-3 px-3 text-right font-mono-num">{marks.totalCredits}/80</td>
                      <td className="py-3 px-3 text-right text-xs text-[#0F766E]">
                        {marks.rows.every((r) => r.passed)
                          ? lang === 'bn'
                            ? 'সম্পন্ন'
                            : 'COMPLETE'
                          : lang === 'bn'
                            ? 'প্রক্রিয়াধীন'
                            : 'ACTIVE'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center text-xs">
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
                  <div className="font-mono-num text-base font-bold text-[#15803D]">{ldCount}/60</div>
                  <div className="text-[#64748B]">
                    {lang === 'bn' ? 'লার্নিং ডিজাইন (সেম ৩)' : 'Learning Designs (Sem III)'}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
                  <div className="font-mono-num text-base font-bold text-[#1E3A5F]">
                    {microDone.length}/5
                  </div>
                  <div className="text-[#64748B]">
                    {lang === 'bn' ? 'মাইক্রো-টিচিং দক্ষতা' : 'Micro-Teaching Skills'}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#D6CEBC] p-3">
                  <div className="font-mono-num text-base font-bold text-[#0F766E]">
                    {outreachCount}/4
                  </div>
                  <div className="text-[#64748B]">
                    {lang === 'bn' ? 'কমিউনিটি আউটরিচ' : 'Community Outreach'}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onOpenCertificate}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold hover:bg-[#274B7A] cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {lang === 'bn' ? 'সার্টিফিকেট / PDF' : 'Transcript / PDF'}
                </button>
                <button
                  type="button"
                  onClick={onOpenSheets}
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-[#0F766E] text-white text-xs font-bold hover:bg-[#0D625B] cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  {lang === 'bn' ? 'Google Sheets' : 'Google Sheets'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
