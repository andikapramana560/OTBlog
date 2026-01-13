export type BlogPost = {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  image: {
    src: string;
    hint: string;
  };
  sources?: string[];
};
