import type { Metadata } from "next";
import { Noto_Sans_Georgian } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-georgian",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ANIME HUB — ანიმეების საიტი",
  description: "უყურე საუკეთესო ანიმეებს ქართული გახმოვანებით და სუბტიტრებით",
};

const themeInitScript = `
  try {
    var t = localStorage.getItem('anime-site-theme');
    if (t === 'light' || t === 'dark') {
      document.documentElement.setAttribute('data-theme', t);
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ka"
      data-theme="dark"
      suppressHydrationWarning
      className={notoSansGeorgian.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
