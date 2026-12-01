import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "حدیث نوراللهی | مدیر رسانه، متخصص تولید محتوا و تبلیغات",
  description:
    "حدیث نوراللهی؛ مدیر رسانه، متخصص تولید محتوا و کارشناس تبلیغات و بازاریابی با بیش از ۵ سال سابقه در حوزه‌های حقوقی، مالی، حسابداری، صنعت و رباتیک.",
  keywords: [
    "حدیث نوراللهی",
    "Hadis Nourollahi",
    "مدیر رسانه",
    "تولید محتوا",
    "تبلیغات و بازاریابی",
    "تدوین ویدئو",
    "سناریونویسی",
    "کمپین تبلیغاتی",
  ],
  openGraph: {
    title: "حدیث نوراللهی | مدیر رسانه، متخصص تولید محتوا و تبلیغات",
    description:
      "متخصص تولید محتوا، مدیریت رسانه، تصویربرداری، تدوین و اجرای کمپین‌های تبلیغاتی در حوزه‌های حقوقی، مالی، صنعت و رباتیک.",
    type: "website",
    locale: "fa_IR",
    alternateLocale: ["en_US"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={vazirmatn.variable}
    >
      <body
        className={`${vazirmatn.className} min-h-screen antialiased transition-colors duration-300`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
