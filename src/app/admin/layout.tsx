import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/i18n-config";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const dictionary = await getDictionary(params.lang);
  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold text-primary-foreground">{dictionary.admin.dashboard}</h1>
        <Button variant="outline" asChild>
            <Link href={`/${params.lang}`}>{dictionary.admin.logout}</Link>
        </Button>
      </div>
      {children}
    </div>
  );
}
