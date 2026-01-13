import { PostForm } from "@/components/post-form";
import { getPost } from "@/lib/blog-posts";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/i18n-config";

export default async function EditPostPage({ params }: { params: { slug: string, lang: Locale } }) {
  const post = await getPost(params.lang, params.slug);
  const dictionary = await getDictionary(params.lang);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h2 className="font-headline text-2xl font-bold mb-6 text-primary-foreground">{dictionary.admin.editPost}</h2>
      <PostForm post={post} dictionary={dictionary.postForm} lang={params.lang} />
    </div>
  );
}
