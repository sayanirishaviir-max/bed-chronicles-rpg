import { NpcDef } from './types';

export interface BondTierInfo {
  label: string;
  color: string;
  bg: string;
  hearts: number;
}

export function getBondScore(npcBonds: Record<string, number> | undefined, npcId: string): number {
  return Math.max(0, Math.min(100, Math.round(npcBonds?.[npcId] ?? 0)));
}

export function getBondTier(score: number, bn: boolean): BondTierInfo {
  if (score >= 75) {
    return {
      label: bn ? 'প্রিয় ও অন্তরঙ্গ' : 'Close Bond',
      color: '#065F46',
      bg: '#ECFDF5',
      hearts: 4,
    };
  }
  if (score >= 45) {
    return {
      label: bn ? 'আস্থাভাজন' : 'Trusted',
      color: '#92400E',
      bg: '#FEF3C7',
      hearts: 3,
    };
  }
  if (score >= 20) {
    return {
      label: bn ? 'বন্ধুত্বপূর্ণ' : 'Friendly',
      color: '#1E3A5F',
      bg: '#E0F2FE',
      hearts: 2,
    };
  }
  return {
    label: bn ? 'পরিচিত' : 'New',
    color: '#475569',
    bg: '#F1F5F9',
    hearts: 1,
  };
}

export function getNpcCategory(npc: NpcDef): 'faculty' | 'campus' {
  if (
    npc.id === 'chai_dada' ||
    npc.id === 'peer_sourav' ||
    npc.id === 'security_kaku' ||
    npc.id === 'asha_didi' ||
    npc.id === 'village_head' ||
    npc.id === 'village_youth'
  ) {
    return 'campus';
  }
  return 'faculty';
}

export function getNpcBondTip(npc: NpcDef, bn: boolean): string {
  switch (npc.id) {
    case 'security_kaku':
      return bn ? 'প্রতিদিন ড্রেস পরে গেটে আইডি কার্ড চেক করাও' : 'Show uniform & ID card daily at the gate';
    case 'chai_dada':
      return bn ? 'ক্যান্টিনে গিয়ে গরম চা বা টিফিন নাও' : 'Grab hot chai or snacks at the Canteen';
    case 'mrs_dutta':
      return bn ? 'লাইব্রেরিতে বই পড়ো ও কুইজ অনুশীলন করো' : 'Visit the Library for notes & quizzes';
    case 'peer_sourav':
      return bn ? 'কথা বলে কলেজ ফলাফল ও নোট শেয়ার করো' : 'Chat to sync results & share study notes';
    case 'principal_sen':
      return bn ? 'নিয়মিত ক্লাস ও ভালো আচরণ বজায় রাখো' : 'Attend classes and visit Principal office';
    case 'asha_didi':
    case 'village_head':
    case 'village_youth':
      return bn ? '৫টি গ্রামে ডেঙ্গু-ম্যালেরিয়া সচেতনতায় সাহায্য করো' : 'Help village health awareness drives';
    default:
      return bn ? 'কক্ষে গিয়ে দেখা করো ও পাঠদান বিষয়ে কথা বলো' : 'Visit their room & talk about pedagogy';
  }
}

export function getNpcAmbientBubble(npcId: string, bn: boolean): string | null {
  const lines: Record<string, { bn: string; en: string }> = {
    chai_dada: { bn: 'গরম চা আর সিঙ্গারা!', en: 'Hot chai & snacks!' },
    principal_sen: { bn: 'মন দিয়ে শেখো, শুভকামনা!', en: 'Learn with dedication!' },
    prof_aparna: { bn: 'আজ নতুন গল্প শিখব', en: 'New lesson awaits!' },
    dr_bose: { bn: 'শিশুমন বুঝে পড়াও', en: 'Understand young minds' },
    mrs_dutta: { bn: 'নতুন বই এসেছে!', en: 'Fresh books arrived!' },
    mr_roy: { bn: 'স্মার্ট ক্লাস তৈরি?', en: 'Ready for smart class?' },
    ms_banerjee: { bn: 'সবার জন্য শিক্ষা!', en: 'Inclusive learning!' },
    peer_sourav: { bn: 'নোটস ও রেজাল্ট নেবে?', en: 'Need notes or sync?' },
    exam_controller: { bn: 'শান্ত মনে পরীক্ষা দাও', en: 'Stay calm for exams' },
    asha_didi: { bn: 'মশারি ব্যবহার করো!', en: 'Stay safe from dengue!' },
    village_head: { bn: 'গ্রামে স্বাগতম!', en: 'Welcome to our village!' },
    micro_mentor: { bn: '৪৫° কোণে বোর্ডে লেখো', en: 'Stand 45° at board!' },
    prof_partha: { bn: 'হাতে-কলমে বিজ্ঞান!', en: 'Hands-on science!' },
    dr_sampa: { bn: 'মঞ্চভীতি কাটাও!', en: 'Speak with confidence!' },
    didi_madhumita: { bn: 'সুর ও নাটকে শেখা!', en: 'Learn through arts!' },
    coach_biplab: { bn: 'প্রাণায়াম করো!', en: 'Daily yoga & fitness!' },
  };
  const found = lines[npcId];
  return found ? (bn ? found.bn : found.en) : null;
}
