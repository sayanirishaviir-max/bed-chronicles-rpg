import { getOfflineRoommateForStudent } from './studentNpcs';
import { Semester } from './types';

export interface HostelRoomInfo {
  roomNumber: string;
  floorLabel: string;
  wingLabel: string;
  bedLabel: string;
  roommate: { id: string; name: string; semester: Semester; section: string };
}

export function getStudentHostelRoom(
  rollNumber: string,
  session: string | undefined,
  semester: Semester
): HostelRoomInfo {
  const digits = rollNumber.replace(/\D/g, '');
  const tail = digits ? parseInt(digits.slice(-3), 10) : 101;
  const floorNum = (tail % 2) + 1; // Floor 1 or Floor 2
  const roomIdx = (tail % 24) + 1;
  const roomNumber = `H-${floorNum}${String(roomIdx).padStart(2, '0')}`;
  return {
    roomNumber,
    floorLabel: floorNum === 1 ? 'Hostel 1st Floor' : 'Hostel 2nd Floor',
    wingLabel: floorNum === 1 ? 'Chaitanyapur East Wing' : 'Balughata West Wing',
    bedLabel: tail % 2 === 0 ? 'Window Bed A' : 'Study Bed B',
    roommate: getOfflineRoommateForStudent(rollNumber, session, semester),
  };
}

export interface HostelActivityDef {
  id: 'sleep' | 'breakfast' | 'uniform' | 'study' | 'adda' | 'tidy' | 'yoga';
  title: string;
  titleBn: string;
  descBn: string;
  xp: number;
  credits: number;
  stamina: number;
  hints?: number;
  advancesToMorning?: boolean;
  putsOnUniform?: boolean;
}

export const HOSTEL_ACTIVITIES: HostelActivityDef[] = [
  {
    id: 'sleep',
    title: 'Sleep Till 6:30 AM Bell',
    titleBn: 'বিছানায় ঘুমাও (সকাল ৬:৩০টা বেল)',
    descBn: 'সারা দিনের ক্লান্তি দূর করে এনার্জি ১০০% করো। সকাল ৬:৩০টায় হস্টেলের ঘণ্টা বাজলে ঘুম থেকে ওঠো!',
    xp: 20,
    credits: 0,
    stamina: 100,
    advancesToMorning: true,
  },
  {
    id: 'breakfast',
    title: 'Hostel Canteen Breakfast',
    titleBn: 'হস্টেল ক্যান্টিনে সকালের খাবার',
    descBn: 'লুচি-তরকারি, ডিম ও চা খেয়ে শক্তি বাড়াও এবং কলেজের জন্য প্রস্তুত হও।',
    xp: 20,
    credits: 0,
    stamina: 35,
  },
  {
    id: 'uniform',
    title: 'Wear College Uniform & ID',
    titleBn: 'কলেজ ড্রেস ও আইডি কার্ড পরো',
    descBn: 'পরিষ্কার কলেজ ড্রেস আর আইডেন্টিটি কার্ড গলায় ঝুলিয়ে গেটে Security Kaku-র চেকের জন্য রেডি হও।',
    xp: 15,
    credits: 0,
    stamina: 5,
    putsOnUniform: true,
  },
  {
    id: 'study',
    title: 'Night Study Table',
    titleBn: 'পড়ার টেবিলে রিভিশন',
    descBn: 'হস্টেলের শান্ত পড়ার টেবিলে বসে B.Ed.-এর নোটস ও প্যারাডাইম রিভিশন দাও।',
    xp: 35,
    credits: 10,
    stamina: -10,
    hints: 1,
  },
  {
    id: 'adda',
    title: 'Roommate Tea & Adda',
    titleBn: 'রুমমেটের সাথে চা ও আড্ডা',
    descBn: 'হস্টেল রুমমেটের সাথে ক্লাসের গল্প, টিপস ও গরম চা শেয়ার করে মন সতেজ করো।',
    xp: 20,
    credits: 5,
    stamina: 30,
  },
  {
    id: 'tidy',
    title: 'Tidy Room & Books',
    titleBn: 'রুম ও বইপত্র গুছিয়ে রাখো',
    descBn: 'বিছানা, টেবিল ও লার্নিং ডিজাইন ফাইল সুন্দরভাবে গুছিয়ে শৃঙ্খলা বোনাস নাও।',
    xp: 25,
    credits: 15,
    stamina: 5,
  },
  {
    id: 'yoga',
    title: 'Morning Stretch & Calm',
    titleBn: 'সকালের যোগব্যায়াম ও প্রাণায়াম',
    descBn: 'বারান্দায় বসে ৫ মিনিট শান্ত শ্বাস-প্রশ্বাস ও স্ট্রেচ করে ফোকাস বাড়াও।',
    xp: 25,
    credits: 5,
    stamina: 40,
  },
];
