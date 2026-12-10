import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import type { BlogPostItem } from '@/data/blog-posts';
import { CMS_ASSET_URL, CMS_URL, cmsAsset, cmsGet } from '@/lib/cms-client';

type ApiBlogPost = {
  slug: string; title: string; excerpt: string; content?: string; cover_image: string;
  author_name: string; published_at: string; updated_at?: string; featured: boolean; tags?: string[];
  seo?: { meta_title: string; meta_description: string; keywords: string[] };
};

function blog(item: ApiBlogPost): BlogPostItem {
  return {
    slug: item.slug, title: item.title, description: item.excerpt, content: item.content ?? item.excerpt,
    blog_keywords: (item.seo?.keywords ?? item.tags ?? []).join(', '), image: cmsAsset(item.cover_image),
    post_date: item.published_at, modified_date: item.updated_at, post_by: item.author_name, featured: item.featured,
    seo: { metaTitle: item.seo?.meta_title ?? item.title, metaDescription: item.seo?.meta_description ?? item.excerpt, keywords: item.seo?.keywords ?? item.tags ?? [] },
    tags: item.tags ?? [],
  };
}

export const getCmsBlogPosts = unstable_cache(
  async () => {
    const data = await cmsGet<ApiBlogPost[]>('/api/blog-posts', { retry: true });
    return data?.map(blog) ?? null;
  },
  ['insights-posts', CMS_URL, CMS_ASSET_URL],
  { revalidate: 60 },
);

export const getCmsBlogPost = cache(async (slug: string) => {
  const data = await cmsGet<ApiBlogPost>(`/api/blog-posts/${encodeURIComponent(slug)}`, { retry: true });
  return data ? blog(data) : null;
});
