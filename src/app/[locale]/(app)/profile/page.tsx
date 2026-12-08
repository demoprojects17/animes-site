import { redirect } from "@/i18n/navigation";
import { getServerSession } from "@/server/auth/session";
import { Navbar } from "@/components/(app)/Navbar";
import { Link } from "@/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { ArrowLeft, User, Mail } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";

export default async function ProfilePage({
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

  return (
    <div>
      <Navbar user={user} activeNav="home" />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-8">
        <Button asChild variant="outline" size="sm" className="mb-6">
          <Link href="/">
            <ArrowLeft className="h-3.5 w-3.5" />
            {locale === "ka" ? "მთავარ გვერდზე დაბრუნება" : "Back to home"}
          </Link>
        </Button>

        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-7 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary)] text-xl font-bold text-white">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[var(--text-primary)]">
                {user.name}
              </h1>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                <Mail className="h-3.5 w-3.5" />
                {user.email}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-xs text-[var(--text-secondary)]">
            <p className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
              <User className="h-4 w-4 text-[var(--accent-primary)]" />
              {locale === "ka" ? "დაცული პროფილის გვერდი" : "Protected Profile Page"}
            </p>
            <p className="mt-1.5">
              {locale === "ka"
                ? "აქ მომავალში დაემატება ნანახი სერიების ისტორია, ფავორიტი ანიმეები და ანგარიშის პარამეტრები."
                : "Watch history, favorite anime, and account settings will appear here."}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
