export type TitleType = "movie" | "series";

export type Mood =
  | "komedi"
  | "dram"
  | "gerilim"
  | "romantik"
  | "bilim-kurgu"
  | "aksiyon"
  | "korku"
  | "aile"
  | "belgesel"
  | "gizem"
  | "macera"
  | "fantastik"
  | "suc"
  | "hapishane"
  | "super-kahraman"
  | "gangster"
  | "surukleyici"
  | "tarih"
  | "kara-mizah"
  | "polisiye"
  | "muzik"
  ;

//export interface Title {
 // id: number;
  //type: TitleType;
  //name: string;
  //slug: string;
//overview?: string;
  //posterUrl?: string;
  //backdropUrl?: string;
 // year?: number;
 // rating?: number; // 0-10
 // runtimeMin?: number;
 // seasonsCount?: number; // dizi için
//  genres?: string[];
//  moods?: Mood[];
//  createdAt?: string;
//  featured?: boolean;
//}
export type Genre = {
  id: number;
  name: string;
  slug: string;
  created_at?: string;
  updated_at?: string;
};

export type Title = {
  id: number;
  slug: string;
  name: string;
  posterUrl?: string | null;
  year?: number | null;
  rating?: number | null;
  seasonsCount?: number | null;
  genres?: Genre[];
};
