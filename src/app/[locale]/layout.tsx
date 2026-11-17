import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { getSiteContent } from "@/lib/content";
import { LOCALES, isLocale } from "@/lib/locale";
import { LocaleProvider } from "@/lib/locale-context";
import { SITE_URL } from "@/lib/site-url";
import "../globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Inter is the brand's secondary face, fixed by .docs/branding-guidline.md.
const inter = Inter({ // taste-skill-ignore
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PRUCOPHIN · Think Wisely. Build Meaningfully.",
    template: "%s · PRUCOPHIN",
  },
  description:
    "PRUCOPHIN is a creative technology and IT solutions partner. We design, develop, and deliver meaningful digital solutions that drive growth and create lasting value.",
  applicationName: "PRUCOPHIN",
  openGraph: {
    type: "website",
    siteName: "PRUCOPHIN",
    title: "PRUCOPHIN · Think Wisely. Build Meaningfully.",
    description:
      "Ideas into reality. Technology into impact. A creative technology and IT solutions partner.",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const site = getSiteContent(locale);

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <Navbar locale={locale} nav={site.nav} />
        <main className="flex-1">
          <LocaleProvider locale={locale}>{children}</LocaleProvider>
        </main>
        <Footer locale={locale} content={site} />
      </body>
    </html>
  );
}
