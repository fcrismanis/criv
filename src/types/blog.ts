export type BlogAuthor = {
  slug: string;
  name: string;
  role: string;
};

export type BlogCategory = {
  slug: string;
  label: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorSlug: string;
  publishedAt: string;
  readingTimeMinutes: number;
  seoDescription: string;
};
