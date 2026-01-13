"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { BlogPost } from "@/lib/types";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock action to simulate network delay
async function mockSubmit() {
  return new Promise(resolve => setTimeout(resolve, 1000));
}

export function PostForm({ post }: { post?: BlogPost }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startTransition(async () => {
      await mockSubmit();
      toast({
        title: post ? "Post Updated!" : "Post Created!",
        description: "Your changes have been saved (simulation).",
      });
      router.push('/admin');
      router.refresh(); // In a real app, this would show the updated data
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-base">Title</Label>
            <Input id="title" defaultValue={post?.title} placeholder="Your amazing blog post title" required className="text-base" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="author" className="text-base">Author</Label>
            <Input id="author" defaultValue={post?.author} placeholder="The author's name" required className="text-base" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image" className="text-base">Picture URL</Label>
            <Input id="image" defaultValue={post?.image.src} placeholder="https://example.com/image.jpg" required className="text-base" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="content" className="text-base">Content</Label>
            <Textarea
              id="content"
              defaultValue={post?.content.trim()}
              placeholder="Write your content here..."
              required
              className="min-h-[400px] text-base"
            />
             <p className="text-sm text-muted-foreground">
                For rich content, you can use HTML tags like `&lt;h3 class="font-headline ..."&gt;` for subheadings or `&lt;ul class="list-disc ..."&gt;` for lists.
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button variant="ghost" asChild>
            <Link href="/admin">Cancel</Link>
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {post ? 'Update Post' : 'Create Post'}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
