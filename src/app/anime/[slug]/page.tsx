import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import AnimePlayer from "@/components/AnimePlayer";
import { ANIMES, getAnimeBySlug } from "@/data/animes";

interface WatchPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ANIMES.map((anime) => ({ slug: anime.slug }));
}

export default async function AnimeWatchPage({ params }: WatchPageProps) {
  const { slug } = await params;
  const anime = getAnimeBySlug(slug);

  if (!anime) {
    notFound();
  }

  const related = ANIMES.filter((a) => a.slug !== anime.slug).slice(0, 4);

  return (
    <div className="min-h-screen pb-16">
      <Navbar activeNav="home" />
      <AnimePlayer anime={anime} related={related} />
    </div>
  );
}
