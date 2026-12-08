# TITLE ANIME — ანიმეების საიტი (Next.js)

მოდულური **Next.js (App Router)** პროექტი Figma-ს Dark Mode და Light Mode დიზაინებით, `next-intl` ინტერნაციონალიზაციით (`/ka`, `/en`), `shadcn/ui` კომპონენტებით, Zod ვალიდაციით, დაცული როუტებით (Protected Routes) და სერვერული API/Services არქიტექტურით.

## ცოცხალი დემო
- **Cloudflare Workers (SSR + API):** https://animes-site.demurigegia0.workers.dev
- **დემო შესვლა:** `demo@animehub.ge` / `demo1234` (OTP რეგისტრაციის დემო კოდი: `123456`)

## არქიტექტურა და ფუნქციონალი
- **UI & თემები:** Tailwind CSS `@theme` ცვლადები, Dark & Light Mode, `shadcn/ui` პრიმიტივები (`src/shared/ui/`), ფიქსირებული ზომის გასაშლელი ნავიგაცია (`≡` ↔ `⏏`)
- **ინტერნაციონალიზაცია (`next-intl`):** `/ka/...` და `/en/...` როუტები, `messages/ka.json` და `messages/en.json` (`snake_case` გასაღებებით)
- **Protected Routes & Auth:** `src/proxy.ts` + `src/middleware.ts`, ხელმოწერილი HTTP-only სესიის ქუქი (`src/server/auth/session.ts`), Login + Register + 6-ნიშნა `InputOTP`
- **სერვერული ფენები:** თხელი `src/app/api/` როუტები, `src/server/services/`, `src/server/db/`, `src/shared/lib/errors.ts`, Zod სქემები (`src/shared/lib/validations.ts`, `src/server/auth/schemas.ts`)

## გაშვება ლოკალურად

```bash
npm install
npm run dev
```

## Cloudflare Workers-ზე ატვირთვა

```bash
npm run deploy
```
