import { getDictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/i18n-config";

export async function SiteFooter({ lang }: { lang: Locale }) {
  const dictionary = await getDictionary(lang);
  return (
    <footer className="py-6 md:px-8 md:py-0">
      <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
        <p className="text-center text-sm leading-loose text-muted-foreground">
          © {new Date().getFullYear()} OT Blog. {dictionary.footer.tagline}
        </p>
      </div>
    </footer>
  );
}
