import Link from "next/link";
import { getPosts } from "@/lib/blog-posts";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { getDictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/i18n-config";

export default async function AdminDashboard({ params }: { params: { lang: Locale }}) {
  const posts = await getPosts(params.lang);
  const dictionary = await getDictionary(params.lang);

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <Button asChild>
          <Link href={`/${params.lang}/admin/new`}>
            <PlusCircle className="mr-2 h-4 w-4" />
            {dictionary.admin.newPost}
          </Link>
        </Button>
      </div>
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{dictionary.admin.table.title}</TableHead>
              <TableHead className="hidden md:table-cell">{dictionary.admin.table.date}</TableHead>
              <TableHead className="text-right">{dictionary.admin.table.actions}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((post) => (
              <TableRow key={post.slug}>
                <TableCell className="font-medium">{post.title}</TableCell>
                <TableCell className="hidden md:table-cell">{post.date}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/${params.lang}/admin/edit/${post.slug}`}>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Edit</span>
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
