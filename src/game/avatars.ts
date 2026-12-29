import { CharacterAppearance, Gender } from './types';

export interface AvatarPreset {
  id: string;
  gender: Gender;
  appearance: CharacterAppearance;
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  {
    id: 'av_m1',
    gender: 'male',
    appearance: {
      skin: '#CE966C',
      hair: '#18181B',
      hairStyle: 'parted',
      top: '#93C5FD',
      bottom: '#1E293B',
      accent: '#1E3A8A',
      outfit: 'shirt_pants',
      hasBackpack: true,
      hasLanyard: true,
      propInHand: 'notebook',
    },
  },
  {
    id: 'av_m2',
    gender: 'male',
    appearance: {
      skin: '#D6A278',
      hair: '#1E293B',
      hairStyle: 'short',
      top: '#0F766E',
      bottom: '#1F2937',
      accent: '#99F6E4',
      outfit: 'sweater_shirt',
      hasGlasses: true,
      hasBackpack: true,
      hasLanyard: true,
      propInHand: 'notebook',
    },
  },
  {
    id: 'av_m3',
    gender: 'male',
    appearance: {
      skin: '#BC845E',
      hair: '#0F172A',
      hairStyle: 'short',
      top: '#334155',
      bottom: '#0F172A',
      accent: '#D9A441',
      outfit: 'blazer',
      hasBeard: true,
      hasLanyard: true,
      propInHand: 'notebook',
    },
  },
  {
    id: 'av_m4',
    gender: 'male',
    appearance: {
      skin: '#D9A983',
      hair: '#27272A',
      hairStyle: 'parted',
      top: '#F5EFE6',
      bottom: '#475569',
      accent: '#9A3412',
      outfit: 'shirt_pants',
      hasGlasses: true,
      hasBackpack: true,
      propInHand: 'notebook',
    },
  },
  {
    id: 'av_f1',
    gender: 'female',
    appearance: {
      skin: '#D69E73',
      hair: '#1C1917',
      hairStyle: 'bun',
      top: '#F5EFE6',
      bottom: '#1E3A5F',
      accent: '#1E40AF',
      outfit: 'kurti_dupatta',
      hasBackpack: true,
      hasLanyard: true,
      propInHand: 'notebook',
    },
  },
  {
    id: 'av_f2',
    gender: 'female',
    appearance: {
      skin: '#DFB089',
      hair: '#18181B',
      hairStyle: 'bob',
      top: '#9D174D',
      bottom: '#FAF7F0',
      accent: '#FBCFE8',
      outfit: 'kurti_dupatta',
      hasGlasses: true,
      hasBackpack: true,
      hasLanyard: true,
      propInHand: 'notebook',
    },
  },
  {
    id: 'av_f3',
    gender: 'female',
    appearance: {
      skin: '#C89268',
      hair: '#1F2937',
      hairStyle: 'bun',
      top: '#FEF3C7',
      bottom: '#7C2D12',
      accent: '#D97706',
      outfit: 'saree',
      hasLanyard: true,
      propInHand: 'notebook',
    },
  },
  {
    id: 'av_f4',
    gender: 'female',
    appearance: {
      skin: '#D4A076',
      hair: '#27272A',
      hairStyle: 'bob',
      top: '#047857',
      bottom: '#ECFDF5',
      accent: '#A7F3D0',
      outfit: 'kurti_dupatta',
      hasBackpack: true,
      hasLanyard: true,
      propInHand: 'notebook',
    },
  },
];

export function getAvatarPreset(avatarId: string | undefined, gender: Gender): AvatarPreset {
  if (avatarId) {
    const found = AVATAR_PRESETS.find((a) => a.id === avatarId);
    if (found) return found;
  }
  return AVATAR_PRESETS.find((a) => a.gender === gender) || AVATAR_PRESETS[0];
}
