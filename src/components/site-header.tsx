import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User } from 'lucide-react';
import type { Locale } from '@/i18n-config';
import { getDictionary } from '@/lib/get-dictionary';
import LanguageSwitcher from './language-switcher';

export async function SiteHeader({ lang }: { lang: Locale }) {
  const dictionary = await getDictionary(lang);
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Link href={`/${lang}`} className="flex items-center space-x-2">
          <span className="font-headline text-2xl font-bold text-primary-foreground">OT Blog</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <LanguageSwitcher lang={lang} />
            <Button variant="ghost" asChild>
              <Link href={`/${lang}/login`}>
                <User className="h-5 w-5" />
                <span className="ml-2 hidden sm:inline">{dictionary.header.admin}</span>
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
