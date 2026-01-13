import { PostForm } from "@/components/post-form";
import { getDictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/i18n-config";

export default async function NewPostPage({ params }: { params: { lang: Locale }}) {
  const dictionary = await getDictionary(params.lang);
  return (
    <div>
      <h2 className="font-headline text-2xl font-bold mb-6 text-primary-foreground">{dictionary.admin.newPost}</h2>
      <PostForm dictionary={dictionary.postForm} lang={params.lang} />
    </div>
  );
}
