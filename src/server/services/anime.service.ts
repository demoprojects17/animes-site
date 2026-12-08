import { animesStore } from "@/server/db/animes.store";
import type { AnimeFilterParams, AnimeItem } from "@/types/anime";

export const animeService = {
  listAll(): AnimeItem[] {
    return animesStore.findAll();
  },

  search(params: AnimeFilterParams): AnimeItem[] {
    return animesStore.findFiltered(params);
  },

  getBySlug(slug: string): AnimeItem | undefined {
    return animesStore.findBySlug(slug);
  },

  getRelated(slug: string, limit = 4): AnimeItem[] {
    return animesStore
      .findAll()
      .filter((anime) => anime.slug !== slug)
      .slice(0, limit);
  },
};
