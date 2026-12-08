import { redirect } from "@/i18n/navigation";
import { getServerSession } from "@/server/auth/session";
import { animeService } from "@/server/services/anime.service";
import { HomeClient } from "@/components/(app)/HomeClient";
import type { AppLocale } from "@/i18n/routing";

export default async function ProtectedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getServerSession();

  if (!user) {
    redirect({ href: "/login", locale: locale as AppLocale });
    return null;
  }

  const animes = animeService.listAll();
  return <HomeClient user={user} animes={animes} />;
}
