import { getServerSession } from "@/server/auth/session";
import { animeService } from "@/server/services/anime.service";
import { HomeClient } from "@/components/(app)/HomeClient";

export default async function HomePage() {
  const user = await getServerSession();
  const animes = animeService.listAll();

  return <HomeClient user={user} animes={animes} />;
}
