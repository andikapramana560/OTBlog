import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { getDictionary } from "@/lib/get-dictionary"
import type { Locale } from "@/i18n-config"

export default async function LoginPage({ params }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(params.lang);
  return (
    <div className="container flex items-center justify-center py-24">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">{dictionary.login.title}</CardTitle>
          <CardDescription>{dictionary.login.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{dictionary.login.email}</Label>
              <Input id="email" type="email" placeholder="admin@example.com" defaultValue="admin@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{dictionary.login.password}</Label>
              <Input id="password" type="password" defaultValue="password" />
            </div>
            <Button className="w-full" asChild>
                <Link href={`/${params.lang}/admin`}>{dictionary.login.loginButton}</Link>
            </Button>
            <p className="text-xs text-center text-muted-foreground pt-2">
                {dictionary.login.demoHint}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
