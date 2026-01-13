// This file is the new home page.
// The old src/app/page.tsx has been moved here.

"use client";

import { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getPosts } from '@/lib/blog-posts';
import type { BlogPost } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation';
import type { Dictionary } from '@/lib/get-dictionary';
import { getDictionary } from '@/lib/get-dictionary-client';
import type { Locale } from '@/i18n-config';


export default function Home({ params: { lang } }: { params: { lang: Locale } }) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(true);
  const [dictionary, setDictionary] = useState<Dictionary | null>(null);

  useEffect(() => {
    setIsLoading(true);
    getPosts(lang).then(initialPosts => {
      setPosts(initialPosts);
      setIsLoading(false);
    });
    getDictionary(lang).then(setDictionary);
  }, [lang]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    startTransition(() => {
      getPosts(lang, query).then(filteredPosts => {
        setPosts(filteredPosts);
      });
    });
  };

  if (isLoading || !dictionary) {
    return (
      <div className="container py-8 md:py-12">
        <div className="mx-auto max-w-3xl text-center">
          <Skeleton className="h-12 w-3/4 mx-auto" />
          <Skeleton className="h-6 w-full mt-6" />
          <Skeleton className="h-6 w-5/6 mt-2 mx-auto" />
        </div>
        <div className="mx-auto mt-10 max-w-xl">
          <Skeleton className="h-14 w-full rounded-full" />
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="flex flex-col overflow-hidden rounded-xl shadow-lg">
              <Skeleton className="h-52 w-full" />
              <CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader>
              <CardContent><div className="space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div></CardContent>
              <CardFooter><Skeleton className="h-4 w-20" /></CardFooter>
            </Card>
          ))}
        </div>
      </div>
    )
  }
  
  return (
    <div className="container py-8 md:py-12">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
          {dictionary.home.title}
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          {dictionary.home.subtitle}
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl">
        <div className="relative">
          <Input
            type="search"
            placeholder={dictionary.home.searchPlaceholder}
            className="w-full rounded-full px-5 py-6 text-base"
            value={searchQuery}
            onChange={handleSearch}
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-5">
            {isPending ? (
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            ) : (
              <Search className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {posts.map(post => (
          <Link href={`/${lang}/blog/${post.slug}`} key={post.slug} className="group block">
            <Card className="flex h-full flex-col overflow-hidden rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="relative h-52 w-full">
                <Image
                  src={post.image.src}
                  alt={post.title}
                  fill
                  className="object-cover"
                  data-ai-hint={post.image.hint}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-xl leading-snug text-primary-foreground transition-colors group-hover:text-accent-foreground">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{post.excerpt}</CardDescription>
              </CardContent>
              <CardFooter>
                <p className="text-sm text-muted-foreground">{post.date}</p>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
      {!isLoading && !isPending && posts.length === 0 && (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">{dictionary.home.noArticles} "{searchQuery}". {dictionary.home.tryAnotherSearch}</p>
        </div>
      )}
    </div>
  );
}
