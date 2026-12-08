import { redirect } from "@/i18n/navigation";
import { getServerSession } from "@/server/auth/session";
import { AppLayoutShell } from "@/app/layouts/app-layout/AppLayoutShell";
import type { AppLocale } from "@/i18n/routing";

export default async function ProtectedAppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await getServerSession();

  if (!session) {
    redirect({ href: "/login", locale: locale as AppLocale });
  }

  return <AppLayoutShell>{children}</AppLayoutShell>;
}
