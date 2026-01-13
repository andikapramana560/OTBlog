import type { Metadata } from 'next';
import '../globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { i18n, type Locale } from '../../i18n-config';
import { Literata, PT_Sans } from "next/font/google"
import { cn } from "@/lib/utils"

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }))
}

export const metadata: Metadata = {
  title: 'OT Blog',
  description: 'A blog about occupational therapy.',
};

const fontHeadline = Literata({
  subsets: ["latin"],
  variable: "--font-headline",
});

const fontBody = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});


export default function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { lang: Locale };
}>) {
  return (
    <html lang={params.lang} suppressHydrationWarning>
       <body className={cn(
          "min-h-screen bg-background font-body antialiased",
          fontHeadline.variable,
          fontBody.variable
        )}>
        <div className="relative flex min-h-screen flex-col">
          <SiteHeader lang={params.lang} />
          <div className="flex-1">{children}</div>
          <SiteFooter lang={params.lang} />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
