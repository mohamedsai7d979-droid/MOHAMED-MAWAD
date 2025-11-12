
export interface Dua {
  id: number;
  category: string;
  arabic: string;
  translation: string;
  reference: string;
}

export interface Hadith {
  id: number;
  category: string;
  arabic: string;
  translation: string;
  explanation: string;
  lessons: string[];
  source: string;
}

export interface Dhikr {
  id: number;
  arabic: string;
  translation: string;
  count: number;
  audioSrc: string;
}

export type View = 'home' | 'duas' | 'hadiths' | 'dhikr' | 'favorites';
