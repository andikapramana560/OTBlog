import { PostForm } from "@/components/post-form";
import { getPost } from "@/lib/blog-posts";
import { notFound } from "next/navigation";

export default async function EditPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h2 className="font-headline text-2xl font-bold mb-6 text-primary-foreground">Edit Post</h2>
      <PostForm post={post} />
    </div>
  );
}
