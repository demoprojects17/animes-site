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
  category: ("new" | "rewatch" | "top" | "soon")[];
  synopsis: string;
  studio: string;
  episodes: Episode[];
}

export const ALL_GENRES: Genre[] = [
  "დრამა",
  "მისტერი",
  "ჰორორი",
  "ანიმაცია",
  "ფანტაზია",
  "კომედია",
  "კრიმინალური",
  "ექშენი",
];

export const ALL_LANGUAGES: LanguageOption[] = [
  "ქართული",
  "იაპონური (სუბ)",
  "ინგლისური",
];

export const ANIMES: AnimeItem[] = [
  {
    id: "1",
    slug: "attack-on-titan",
    title: "შეტევა ტიტანებზე",
    originalTitle: "Shingeki no Kyojin",
    poster: "/posters/aot.svg",
    imdb: 9.1,
    year: 2023,
    episodesCount: 24,
    status: "დასრულებული",
    genres: ["დრამა", "ექშენი", "მისტერი", "ჰორორი"],
    languages: ["ქართული", "იაპონური (სუბ)", "ინგლისური"],
    category: ["new", "top", "rewatch"],
    studio: "MAPPA",
    synopsis:
      "კაცობრიობა გიგანტური კედლების მიღმა ცხოვრობს, რათა თავი დაიცვას ტიტანებისგან. ერენ იეგერი და მისი მეგობრები იწყებენ ბრძოლას თავისუფლებისა და სამყაროს საიდუმლოს ამოსახსნელად.",
    episodes: [
      { number: 1, title: "შენკენ, 2000 წლის შემდეგ", duration: "24:15" },
      { number: 2, title: "ის დღე", duration: "24:10" },
      { number: 3, title: "სუსტი სინათლე სასოწარკვეთაში", duration: "24:05" },
      { number: 4, title: "დაშლის ღამე", duration: "24:18" },
      { number: 5, title: "პირველი ბრძოლა", duration: "24:12" },
      { number: 6, title: "სამყარო, რომელიც გოგონამ ნახა", duration: "24:00" },
    ],
  },
  {
    id: "2",
    slug: "demon-slayer",
    title: "დემონების მკვლელი",
    originalTitle: "Kimetsu no Yaiba",
    poster: "/posters/demon-slayer.svg",
    imdb: 8.7,
    year: 2024,
    episodesCount: 26,
    status: "მიმდინარე",
    genres: ["ფანტაზია", "ექშენი", "ანიმაცია", "დრამა"],
    languages: ["ქართული", "იაპონური (სუბ)"],
    category: ["new", "rewatch", "top"],
    studio: "ufotable",
    synopsis:
      "ტანჯირო კამადო დემონების მკვლელთა კორპუსში ერთიანდება, რათა გადაარჩინოს თავისი და ნეზუკო და შური იძიოს ოჯახის ტრაგედიაზე.",
    episodes: [
      { number: 1, title: "სისასტიკე", duration: "23:55" },
      { number: 2, title: "მწვრთნელი უროკოდაკი", duration: "23:40" },
      { number: 3, title: "საბიტო და მაკომო", duration: "23:45" },
      { number: 4, title: "საბოლოო შერჩევა", duration: "24:02" },
      { number: 5, title: "ჩემი ფოლადი", duration: "23:50" },
    ],
  },
  {
    id: "3",
    slug: "jujutsu-kaisen",
    title: "ჯუჯუცუ კაისენი",
    originalTitle: "Jujutsu Kaisen",
    poster: "/posters/jjk.svg",
    imdb: 8.6,
    year: 2024,
    episodesCount: 23,
    status: "მიმდინარე",
    genres: ["ექშენი", "ფანტაზია", "ჰორორი", "ანიმაცია"],
    languages: ["ქართული", "იაპონური (სუბ)", "ინგლისური"],
    category: ["new", "top"],
    studio: "MAPPA",
    synopsis:
      "იუჯი იტადორი მოულოდნელად წყევლის ძალას ეუფლება და ტოკიოს ჯუჯუცუს აკადემიაში იწყებს სწავლას, სადაც ბნელ ძალებს ებრძვის.",
    episodes: [
      { number: 1, title: "რიომენ სუკუნა", duration: "23:55" },
      { number: 2, title: "ჩემი თავისთვის", duration: "23:48" },
      { number: 3, title: "ფოლადის გოგონა", duration: "23:52" },
      { number: 4, title: "წყევლის საშო", duration: "24:10" },
    ],
  },
  {
    id: "4",
    slug: "solo-leveling",
    title: "სოლო ლეველინგი",
    originalTitle: "Ore dake Level Up na Ken",
    poster: "/posters/solo-leveling.svg",
    imdb: 8.5,
    year: 2025,
    episodesCount: 12,
    status: "მიმდინარე",
    genres: ["ფანტაზია", "ექშენი", "მისტერი"],
    languages: ["ქართული", "იაპონური (სუბ)"],
    category: ["new", "rewatch"],
    studio: "A-1 Pictures",
    synopsis:
      "ყველაზე სუსტი მონადირე სუნგ ჯინ-ვუ საიდუმლო სისტემას იღებს, რომელიც მას საშუალებას აძლევს შეუზღუდავად აიმაღლოს დონე.",
    episodes: [
      { number: 1, title: "მიჩვეული ვარ ამას", duration: "23:40" },
      { number: 2, title: "კიდევ ერთი შანსი რომ მქონდეს", duration: "23:45" },
      { number: 3, title: "თამაშს ჰგავს", duration: "23:50" },
      { number: 4, title: "უფრო ძლიერი უნდა გავხდე", duration: "23:42" },
    ],
  },
  {
    id: "5",
    slug: "death-note",
    title: "სიკვდილის რვეული",
    originalTitle: "Death Note",
    poster: "/posters/death-note.svg",
    imdb: 9.0,
    year: 2007,
    episodesCount: 37,
    status: "დასრულებული",
    genres: ["მისტერი", "კრიმინალური", "დრამა", "ჰორორი"],
    languages: ["ქართული", "იაპონური (სუბ)", "ინგლისური"],
    category: ["rewatch", "top"],
    studio: "Madhouse",
    synopsis:
      "გენიოსი მოსწავლე ლაით იაგამი პოულობს ზებუნებრივ რვეულს, რომელშიც ჩაწერილი ნებისმიერი ადამიანის სახელი სიკვდილს იწვევს. მას ლეგენდარული დეტექტივი L უპირისპირდება.",
    episodes: [
      { number: 1, title: "ხელახლა დაბადება", duration: "22:55" },
      { number: 2, title: "დაპირისპირება", duration: "22:50" },
      { number: 3, title: "გარიგება", duration: "22:52" },
      { number: 4, title: "დევნა", duration: "22:48" },
    ],
  },
  {
    id: "6",
    slug: "one-piece",
    title: "ვან პისი",
    originalTitle: "One Piece",
    poster: "/posters/one-piece.svg",
    imdb: 9.0,
    year: 2024,
    episodesCount: 1120,
    status: "მიმდინარე",
    genres: ["ფანტაზია", "კომედია", "ანიმაცია", "ექშენი"],
    languages: ["ქართული", "იაპონური (სუბ)"],
    category: ["rewatch", "top"],
    studio: "Toei Animation",
    synopsis:
      "მანკი დ. ლუფი და მისი ჩალის ქუდის მეკობრეები გრანდ ლაინის ოკეანეებში მიემგზავრებიან ლეგენდარული განძის — ვან პისის მოსაძებნად.",
    episodes: [
      { number: 1, title: "მე ლუფი ვარ! კაცი, რომელიც მეკობრეების მეფე გახდება", duration: "24:00" },
      { number: 2, title: "დიდი ხმალოსნის გამოჩენა", duration: "24:05" },
      { number: 3, title: "მორგანი ლუფის წინააღმდეგ", duration: "23:55" },
    ],
  },
  {
    id: "7",
    slug: "chainsaw-man",
    title: "ჯაჭვის ხერხის კაცი",
    originalTitle: "Chainsaw Man",
    poster: "/posters/chainsaw-man.svg",
    imdb: 8.4,
    year: 2023,
    episodesCount: 12,
    status: "დასრულებული",
    genres: ["ექშენი", "ჰორორი", "კომედია", "დრამა"],
    languages: ["ქართული", "იაპონური (სუბ)", "ინგლისური"],
    category: ["rewatch", "new"],
    studio: "MAPPA",
    synopsis:
      "დენჯი თავის დემონ-ძაღლ პოჩიტასთან ერთად ერთიანდება და ხდება ჯაჭვის ხერხის კაცი, რათა იბრძოლოს სახელმწიფო უსაფრთხოების დემონებზე მონადირეთა რიგებში.",
    episodes: [
      { number: 1, title: "ძაღლი და ჯაჭვის ხერხი", duration: "24:10" },
      { number: 2, title: "ჩასვლა ტოკიოში", duration: "24:00" },
      { number: 3, title: "მიაუს ადგილსამყოფელი", duration: "23:55" },
    ],
  },
  {
    id: "8",
    slug: "fullmetal-alchemist",
    title: "ფოლადის ალქიმიკოსი",
    originalTitle: "Fullmetal Alchemist: Brotherhood",
    poster: "/posters/fmab.svg",
    imdb: 9.1,
    year: 2010,
    episodesCount: 64,
    status: "დასრულებული",
    genres: ["ფანტაზია", "დრამა", "მისტერი", "ანიმაცია"],
    languages: ["ქართული", "იაპონური (სუბ)", "ინგლისური"],
    category: ["top", "rewatch"],
    studio: "Bones",
    synopsis:
      "ძმები ედვარდ და ალფონს ელრიკები ფილოსოფიური ქვის საძიებლად მიდიან, რათა დაიბრუნონ აკრძალული ალქიმიის შედეგად დაკარგული სხეულები.",
    episodes: [
      { number: 1, title: "ფოლადის ალქიმიკოსი", duration: "24:20" },
      { number: 2, title: "პირველი დღე", duration: "24:15" },
      { number: 3, title: "ერესის ქალაქი", duration: "24:10" },
    ],
  },
  {
    id: "9",
    slug: "cyberpunk-edgerunners",
    title: "კიბერპანკი: ნაპირზე მორბენლები",
    originalTitle: "Cyberpunk: Edgerunners",
    poster: "/posters/cyberpunk.svg",
    imdb: 8.3,
    year: 2026,
    episodesCount: 10,
    status: "მალე",
    genres: ["კრიმინალური", "ექშენი", "დრამა", "ანიმაცია"],
    languages: ["ქართული", "ინგლისური"],
    category: ["soon", "top"],
    studio: "Studio Trigger",
    synopsis:
      "ნაით სითის ნეონის ქუჩებში ქუჩის ბიჭი დევიდი გადარჩენისთვის კიბერნეტიკულ იმპლანტებს იდგამს და ედჯრანერების გუნდს უერთდება.",
    episodes: [
      { number: 1, title: "გაგიცრუე იმედები", duration: "24:30" },
      { number: 2, title: "როგორც ბიჭი", duration: "24:15" },
    ],
  },
  {
    id: "10",
    slug: "frieren-beyond",
    title: "ფრირენი: მოგზაურობის დასასრულს",
    originalTitle: "Sousou no Frieren",
    poster: "/posters/frieren.svg",
    imdb: 8.9,
    year: 2026,
    episodesCount: 28,
    status: "მალე",
    genres: ["ფანტაზია", "დრამა", "ანიმაცია"],
    languages: ["ქართული", "იაპონური (სუბ)"],
    category: ["soon", "top", "new"],
    studio: "Madhouse",
    synopsis:
      "დემონთა მეფის დამარცხების შემდეგ, უკვდავი ელფი ჯადოქარი ფრირენი ახალ მოგზაურობას იწყებს, რათა უკეთ გაიცნოს ადამიანთა გულები და დროის ფასი.",
    episodes: [
      { number: 1, title: "მოგზაურობის დასასრული", duration: "26:00" },
      { number: 2, title: "აუცილებელი არ იყო ჯადოქრობა ყოფილიყო", duration: "24:10" },
    ],
  },
  {
    id: "11",
    slug: "vinland-saga",
    title: "ვინლანდის საგა",
    originalTitle: "Vinland Saga",
    poster: "/posters/vinland.svg",
    imdb: 8.8,
    year: 2026,
    episodesCount: 24,
    status: "მალე",
    genres: ["დრამა", "ექშენი", "კრიმინალური"],
    languages: ["ქართული", "იაპონური (სუბ)"],
    category: ["soon", "rewatch"],
    studio: "MAPPA",
    synopsis:
      "ახალგაზრდა ვიკინგი თორფინი შურისძიებისა და მშვიდობიანი მიწის — ვინლანდის პოვნის გზაზე რთულ სულიერ გარდაქმნას გადის.",
    episodes: [
      { number: 1, title: "სადღაც არა აქ", duration: "24:05" },
      { number: 2, title: "ხმალი", duration: "24:00" },
    ],
  },
  {
    id: "12",
    slug: "spy-x-family",
    title: "ჯაშუშის ოჯახი",
    originalTitle: "SPY x FAMILY",
    poster: "/posters/spy-family.svg",
    imdb: 8.3,
    year: 2026,
    episodesCount: 25,
    status: "მალე",
    genres: ["კომედია", "ექშენი", "ანიმაცია", "მისტერი"],
    languages: ["ქართული", "იაპონური (სუბ)", "ინგლისური"],
    category: ["soon", "new"],
    studio: "Wit Studio",
    synopsis:
      "საიდუმლო აგენტი, დაქირავებული მკვლელი და ტელეპატი გოგონა ყალბ ოჯახს ქმნიან მსოფლიო მშვიდობის გადასარჩენად — ისე, რომ ერთმანეთის საიდუმლო არ იციან.",
    episodes: [
      { number: 1, title: "ოპერაცია სტრიქსი", duration: "24:10" },
      { number: 2, title: "ცოლის მოძებნა", duration: "24:05" },
    ],
  },
];

export function getAnimeBySlug(slug: string): AnimeItem | undefined {
  return ANIMES.find((a) => a.slug === slug);
}
