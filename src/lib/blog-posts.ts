import type { BlogPost } from './types';
import { placeholderImages } from './placeholder-images';
import { getDictionary } from './get-dictionary';
import type { Locale } from '@/i18n-config';

function findImage(id: string) {
    const image = placeholderImages.find(img => img.id === id);
    if (!image) {
        console.warn(`Image with id ${id} not found. Using default.`);
        return { src: 'https://picsum.photos/seed/default/800/600', hint: 'default image' };
    }
    return { src: image.imageUrl, hint: image.imageHint };
}

// This is mock data for post metadata. The translatable content is now in dictionary files.
const postMetadata = [
  {
    slug: 'the-healing-power-of-clay',
    author: 'Dr. Evelyn Reed',
    date: '2024-07-15',
    image: findImage('blog-1'),
    sources: ['American Occupational Therapy Association. (2020). OT Practice Framework.'],
  },
  {
    slug: 'gardening-for-the-mind',
    author: 'Leo Kim',
    date: '2024-06-28',
    image: findImage('blog-4'),
    sources: ['Horticultural Therapy Institute. (n.d.). What is Horticultural Therapy?'],
  },
  {
    slug: 'the-role-of-play-in-pediatric-ot',
    author: 'Dr. Aisha Khan',
    date: '2024-05-19',
    image: findImage('blog-3'),
    sources: ['Bundy, A. C. (2002). Play as a medium for therapy.'],
  },
];

async function getTranslatedPosts(lang: Locale): Promise<BlogPost[]> {
    const dictionary = await getDictionary(lang);
    const blogContent = dictionary.blog.posts;

    return postMetadata.map(meta => {
        const content = blogContent[meta.slug as keyof typeof blogContent];
        return {
            ...meta,
            ...content
        };
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}


export async function getPosts(lang: Locale, query?: string): Promise<BlogPost[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const posts = await getTranslatedPosts(lang);

  if (query) {
    return posts.filter(post =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase())
    );
  }
  return posts;
}

export async function getPost(lang: Locale, slug: string): Promise<BlogPost | undefined> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  const posts = await getTranslatedPosts(lang);
  return posts.find(post => post.slug === slug);
}
