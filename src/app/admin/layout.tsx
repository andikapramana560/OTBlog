import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold text-primary-foreground">Admin Dashboard</h1>
        <Button variant="outline" asChild>
            <Link href="/">Log out</Link>
        </Button>
      </div>
      {children}
    </div>
  );
}
