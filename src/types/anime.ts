export type Genre =
  | "დრამა"
  | "მისტერი"
  | "ჰორორი"
  | "ანიმაცია"
  | "ფანტაზია"
  | "კომედია"
  | "კრიმინალური"
  | "ექშენი";

export type LanguageOption = "ქართული" | "იაპონური (სუბ)" | "ინგლისური";

export type AnimeCategory = "new" | "rewatch" | "top" | "soon";

export interface Episode {
  number: number;
  title: string;
  duration: string;
}

export interface AnimeItem {
  id: string;
  slug: string;
  title: string;
  originalTitle: string;
  poster: string;
  imdb: number;
  year: number;
  episodesCount: number;
  status: "მიმდინარე" | "დასრულებული" | "მალე";
  genres: Genre[];
  languages: LanguageOption[];
  category: AnimeCategory[];
  synopsis: string;
  studio: string;
  episodes: Episode[];
}

export interface AnimeFilterParams {
  query?: string;
  genres?: Genre[];
  language?: LanguageOption | null;
}
