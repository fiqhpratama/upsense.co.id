import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { connection } from 'next/server';
import { ContactBanner, HomeFooter, HomeHeader } from '@/components/home/chrome';
import styles from '@/components/home/home.module.css';
import InsightsClient from './insights-client';
import { getCmsBlogPosts } from '@/lib/cms-insights';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Blog UPSENSE | Insight Teknologi Bisnis',
  description: 'Artikel UPSENSE tentang software enterprise, keamanan data, otomasi proses, dan transformasi digital untuk perusahaan Indonesia.',
  alternates: { canonical: '/blog/' },
};

export default async function BlogPage() {
  await connection();
  // Catch outside the cache so a CMS failure cannot replace the last successful response.
  const posts = await getCmsBlogPosts().catch((error) => {
    console.warn('Unable to load the Insights list from CMS:', error);
    return undefined;
  });
  const articles = (posts ?? []).map(({ slug, title, description, image, post_date, featured, tags, blog_keywords }) => ({
    slug, title, description, image, post_date, featured, tags, blog_keywords,
  }));

  return (
    <div className={`${jakarta.className} ${styles.home} [--color-brand-primary:#013e77] [--color-primary:#013e77] [&>footer>div>p]:mt-7 [&>footer>div>p]:pt-7`}>
      <HomeHeader activeHref="/blog/" />
      <main id="main-content" tabIndex={-1}>
        <InsightsClient initialPosts={articles} cmsUnavailable={posts === undefined} />
        <ContactBanner
          eyebrow="Mulai dari Discovery Call"
          description="Hubungi tim sales kami untuk konsultasi dan diskusi proyek. Siap membangun sistem yang siap berkembang bersama bisnis Anda."
        />
      </main>
      <HomeFooter description="Partner transformasi digital: IT consulting dan software development berbasis di Jakarta." />
    </div>
  );
}
