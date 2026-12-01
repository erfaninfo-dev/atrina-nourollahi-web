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
  title: "آترینا نوراللهی | طراحی وب‌سایت",
  description:
    "طراحی وب‌سایت شرکتی، فروشگاهی، شخصی و اختصاصی توسط آترینا نوراللهی — طراحی مینیمال، سریع و کاملاً ریسپانسیو.",
  keywords: [
    "آترینا نوراللهی",
    "Atrina Nourollahi",
    "طراحی سایت",
    "طراحی وبسایت",
    "طراحی سایت فروشگاهی",
    "طراحی سایت شرکتی",
  ],
  openGraph: {
    title: "آترینا نوراللهی | طراحی وب‌سایت",
    description:
      "طراحی انواع وب‌سایت شرکتی، فروشگاهی، شخصی و اختصاصی با طراحی مینیمال و استاندارد.",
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
