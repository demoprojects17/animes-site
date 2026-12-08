import { notFound } from "next/navigation";
import { redirect } from "@/i18n/navigation";
import { getServerSession } from "@/server/auth/session";
import { animeService } from "@/server/services/anime.service";
import { Navbar } from "@/components/(app)/Navbar";
import { AnimePlayer } from "@/components/(app)/AnimePlayer";
import type { AppLocale } from "@/i18n/routing";

interface WatchPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export default async function AnimeWatchPage({ params }: WatchPageProps) {
  const { locale, slug } = await params;
  const user = await getServerSession();

  if (!user) {
    redirect({ href: "/login", locale: locale as AppLocale });
    return null;
  }

  const anime = animeService.getBySlug(slug);
  if (!anime) {
    notFound();
  }

  const related = animeService.getRelated(anime.slug, 4);

  return (
    <div>
      <Navbar user={user} activeNav="home" />
      <AnimePlayer anime={anime} related={related} />
    </div>
  );
}
