
import type { Dua, Hadith, Dhikr } from '../types';

export const duas: Dua[] = [
  { id: 1, category: 'من القرآن', arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', translation: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.', reference: 'البقرة: 201' },
  { id: 2, category: 'من السنة', arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ', translation: 'O Allah, I ask You for forgiveness and well-being in this world and in the Hereafter.', reference: 'سنن ابن ماجه' },
  { id: 3, category: 'للسفر', arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ', translation: 'Glory is to Him Who has provided this for us though we could never have had it by our efforts. And verily, to Our Lord we are returning.', reference: 'الزخرف: 13-14' },
  { id: 4, category: 'للمرض', arabic: 'أَذْهِبِ الْبَأْسَ رَبَّ النَّاسِ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا', translation: 'Remove the harm, O Lord of mankind, and heal, You are the Healer. There is no healing except Your healing, a healing that leaves no illness.', reference: 'صحيح البخاري' },
];

export const hadiths: Hadith[] = [
  {
    id: 1,
    category: 'الأخلاق',
    arabic: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ',
    translation: 'I was sent only to perfect noble character.',
    explanation: 'يوضح هذا الحديث الغاية الأسمى من بعثة النبي محمد صلى الله عليه وسلم، وهي إتمام الأخلاق الفاضلة وتأسيس مجتمع قائم على القيم النبيلة.',
    lessons: ['أهمية الأخلاق في الإسلام.', 'النبي قدوة في حسن الخلق.', 'السعي لتحسين الخلق عبادة.'],
    source: 'مسند أحمد'
  },
  {
    id: 2,
    category: 'العبادات',
    arabic: 'مَنْ صَلَّى عَلَيَّ صَلَاةً وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرَ صَلَوَاتٍ، وَحُطَّتْ عَنْهُ عَشْرُ خَطِيئَاتٍ، وَرُفِعَتْ لَهُ عَشْرُ دَرَجَاتٍ',
    translation: 'Whoever sends blessings upon me once, Allah will send blessings upon him tenfold, and will erase ten sins from him, and will raise him ten degrees in status.',
    explanation: 'يبين الحديث فضل الصلاة على النبي صلى الله عليه وسلم، وأنها من أعظم القربات التي يعود نفعها على العبد في الدنيا والآخرة.',
    lessons: ['فضل الصلاة على النبي.', 'كثرة الصلاة على النبي سبب لمغفرة الذنوب ورفعة الدرجات.'],
    source: 'سنن النسائي'
  },
  {
    id: 3,
    category: 'العلم',
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
    translation: 'Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise.',
    explanation: 'هذا الحديث يحث على طلب العلم ويبين فضله العظيم، حيث أن العلم هو الطريق الموصل إلى معرفة الله وخشيته، وهو سبب لدخول الجنة.',
    lessons: ['فضل طلب العلم.', 'طلب العلم سبب لدخول الجنة.', 'الإسلام دين يشجع على التعلم.'],
    source: 'صحيح مسلم'
  }
];

export const dhikrList: Dhikr[] = [
    { id: 1, arabic: 'سُبْحَانَ اللَّهِ', translation: 'Glory be to Allah', count: 33, audioSrc: '' },
    { id: 2, arabic: 'الْحَمْدُ لِلَّهِ', translation: 'Praise be to Allah', count: 33, audioSrc: '' },
    { id: 3, arabic: 'اللَّهُ أَكْبَرُ', translation: 'Allah is the Greatest', count: 33, audioSrc: '' },
    { id: 4, arabic: 'أَسْتَغْفِرُ اللَّهَ', translation: 'I seek forgiveness from Allah', count: 100, audioSrc: '' }
];
