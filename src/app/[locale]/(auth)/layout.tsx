import { redirect } from "@/i18n/navigation";
import { getServerSession } from "@/server/auth/session";
import { AuthLayoutShell } from "@/app/layouts/auth-layout/AuthLayoutShell";
import type { AppLocale } from "@/i18n/routing";

export default async function AuthGroupLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await getServerSession();

  if (session) {
    redirect({ href: "/", locale: locale as AppLocale });
  }

  return <AuthLayoutShell>{children}</AuthLayoutShell>;
}
