import { ANIMES } from "@/data/animes";
import type { AnimeFilterParams, AnimeItem } from "@/types/anime";
import { normalizeSearchText } from "@/shared/helpers/format";

export const animesStore = {
  findAll(): AnimeItem[] {
    return ANIMES;
  },

  findBySlug(slug: string): AnimeItem | undefined {
    return ANIMES.find((anime) => anime.slug === slug);
  },

  findFiltered(params: AnimeFilterParams): AnimeItem[] {
    const normalizedQuery = params.query
      ? normalizeSearchText(params.query)
      : "";

    return ANIMES.filter((anime) => {
      if (normalizedQuery) {
        const matchesTitle = normalizeSearchText(anime.title).includes(
          normalizedQuery
        );
        const matchesOriginal = normalizeSearchText(
          anime.originalTitle
        ).includes(normalizedQuery);
        if (!matchesTitle && !matchesOriginal) {
          return false;
        }
      }

      if (params.genres && params.genres.length > 0) {
        const hasGenre = params.genres.some((g) => anime.genres.includes(g));
        if (!hasGenre) {
          return false;
        }
      }

      if (params.language) {
        if (!anime.languages.includes(params.language)) {
          return false;
        }
      }

      return true;
    });
  },
};
