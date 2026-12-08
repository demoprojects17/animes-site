import { AppLayoutShell } from "@/app/layouts/app-layout/AppLayoutShell";

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayoutShell>{children}</AppLayoutShell>;
}
