// app/layout.tsx
import { routing } from "@/i18n/routing";
import "./globals.css";
import { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Roboto, Tajawal } from "next/font/google";

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
});
const tajawal = Tajawal({
  weight: "400",
  subsets: ['arabic'],
});
const tanha = localFont({ src: "./fonts/tanha/Tanha.woff" });

// Define the metadata object for the app
export const metadata: Metadata = {
  title: "نوبت",
  description: "اپلیکیشن نوبت دهی پزشکان",
};

// Server-side layout
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  return (
    <html
      lang={locale}
      dir={locale === "ar" || locale === "fa" ? "rtl" : "ltr"}
    >
      <body
        className={`relative overscroll-none  ${
          locale === "fa"
            ? tanha.className
            : locale === "ar"
            ? tajawal.className
            : roboto.className
        }`}
        // style={{ backgroundImage: "url('/images/main-background.jpg')" }}
      >
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
