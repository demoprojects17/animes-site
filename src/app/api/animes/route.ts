import { serverAnimeSearchSchema } from "@/server/auth/schemas";
import { animeService } from "@/server/services/anime.service";
import {
  createErrorResponse,
  createSuccessResponse,
  formatZodError,
} from "@/shared/lib/errors";
import type { Genre, LanguageOption } from "@/types/anime";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const parsed = serverAnimeSearchSchema.safeParse({
      q: searchParams.get("q") || undefined,
      genre: searchParams.get("genre") || undefined,
      language: searchParams.get("language") || undefined,
    });

    if (!parsed.success) {
      return createErrorResponse(formatZodError(parsed.error));
    }

    const animes = animeService.search({
      query: parsed.data.q,
      genres: parsed.data.genre ? [parsed.data.genre as Genre] : undefined,
      language: (parsed.data.language as LanguageOption) || null,
    });

    return createSuccessResponse({ animes }, 200);
  } catch (error) {
    return createErrorResponse(error);
  }
}
