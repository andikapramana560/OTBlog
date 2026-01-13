import { getPost } from '@/lib/blog-posts';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import type { Locale } from '@/i18n-config';
import { getDictionary } from '@/lib/get-dictionary';


type BlogPostPageProps = {
  params: {
    slug: string;
    lang: Locale;
  };
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPost(params.lang, params.slug);
  const dictionary = await getDictionary(params.lang);

  if (!post) {
    notFound();
  }

  return (
    <article className="container max-w-3xl py-8 md:py-12">
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm text-muted-foreground">{post.date}</p>
        <h1 className="font-headline text-4xl font-extrabold tracking-tight lg:text-5xl text-primary-foreground">
          {post.title}
        </h1>
        <p className="mt-4 text-muted-foreground">{dictionary.blog.by} {post.author}</p>
      </div>
      
      <div className="relative my-8 h-64 md:h-96 w-full overflow-hidden rounded-xl shadow-lg">
        <Image 
          src={post.image.src} 
          alt={post.title} 
          fill 
          className="object-cover" 
          priority
          data-ai-hint={post.image.hint}
        />
      </div>

      <div 
        className="mx-auto max-w-none space-y-6 text-lg text-foreground/90"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {post.sources && post.sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-border">
            <h4 className="font-headline text-lg font-semibold mb-4">{dictionary.blog.sources}</h4>
            <ul className="space-y-2 list-disc list-inside text-sm text-muted-foreground italic">
              {post.sources.map((source, index) => (
                <li key={index}>{source}</li>
              ))}
            </ul>
        </div>
      )}
    </article>
  );
}
