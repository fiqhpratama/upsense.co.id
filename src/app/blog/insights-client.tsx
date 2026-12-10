'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import styles from '@/components/home/home.module.css';
import { Button } from '@/components/ui/button';
import type { BlogPostItem } from '@/data/blog-posts';

const pageSize = 9;
const categories = ['Semua', 'Transformasi Digital', 'ERP & Odoo', 'AI & Otomasi', 'Studi Kasus'] as const;
type Category = typeof categories[number];
type Article = Pick<BlogPostItem, 'slug' | 'title' | 'description' | 'image' | 'post_date' | 'featured' | 'tags' | 'blog_keywords'>;

const editorial = [
  ['perusahaan-jasa-pembuatan-software-bekasi', 'Transformasi Digital'],
  ['custom-learning-management-system-bangun-lms-perusahaan-anda-sekarang', 'Transformasi Digital'],
  ['upsense-sukses-menerapkan-digital-transformasi-bill-of-material-di-tostem-indonesia', 'Studi Kasus'],
  ['10-rekomendasi-software-house-di-kota-bekasi-untuk-kebutuhan-digital-bisnis', 'Transformasi Digital'],
  ['implementasi-sistem-informasi-hr-attendance-mobile-manufacturing-enterprise', 'Studi Kasus'],
  ['rekomendasi-perusahaan-it-bekasi-tuntuk-kebutuhan-bisnis-anda', 'Transformasi Digital'],
  ['rekomendasi-jasa-it-software-house-kabupaten-bogor', 'Transformasi Digital'],
  ['rekomendasi-penyedia-pintu-dan-jendela-aluminium-luxury-berkualitas', 'Transformasi Digital'],
  ['daftar-payment-gateway-terkemuka-indonesia', 'Transformasi Digital'],
  ['pentingnya-audit-trail-dalam-aplikasi-enterprise', 'Transformasi Digital'],
] as const;

function getCategory(post: Article): Exclude<Category, 'Semua'> {
  const topics = [post.title, ...(post.tags ?? [])].join(' ');
  if (/\b(studi kasus|case stud(?:y|ies))\b/i.test(topics)) return 'Studi Kasus';
  if (/\b(erp|odoo)\b/i.test(topics)) return 'ERP & Odoo';
  if (/\b(ai|artificial intelligence|otomasi|otomatisasi|automation)\b/i.test(topics)) return 'AI & Otomasi';
  return 'Transformasi Digital';
}

export default function InsightsClient({ initialPosts, cmsUnavailable }: {
  initialPosts: Article[];
  cmsUnavailable: boolean;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('Semua');
  const [page, setPage] = useState(1);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const articles = useMemo(() => initialPosts.map(post => {
    const position = editorial.findIndex(([slug]) => slug === post.slug);
    return {
      ...post,
      topic: editorial[position]?.[1] ?? getCategory(post),
      rank: position < 0 ? editorial.length : position,
    };
  }).sort((a, b) => a.rank - b.rank || Date.parse(b.post_date) - Date.parse(a.post_date)), [initialPosts]);

  const term = query.trim().toLowerCase();
  const featured = !term && category === 'Semua'
    ? articles.find(post => post.rank === 0) ?? articles.find(post => post.featured) ?? articles[0]
    : undefined;
  const archive = articles.filter(post =>
    post !== featured &&
    (category === 'Semua' || category === post.topic) &&
    (!term || [post.title, post.description, post.topic, post.blog_keywords, ...(post.tags ?? [])].some(text => text.toLowerCase().includes(term)))
  );
  const lastPage = Math.max(1, Math.ceil(archive.length / pageSize));
  const start = (page - 1) * pageSize;
  const featuredImage = featured?.rank === 0 ? '/insights/software-bekasi.webp' : featured?.image;

  return (
    <>
      <section aria-labelledby="insights-title" className="bg-[var(--home-tint)]">
        <div className={`${styles.container} grid gap-[18px] py-12 lg:pt-[67px] lg:pb-[65px]`}>
          <p className={`${styles.eyebrow} !tracking-[1.2px]`}>04 / INSIGHTS</p>
          <h1 id="insights-title" className="text-[clamp(38px,6vw,55px)] leading-[1.1] tracking-[-0.048em] lg:text-[clamp(48px,4.653vw,67px)]">
            Wawasan untuk<br className="hidden sm:block" /> keputusan digital
          </h1>
          <p className="text-base leading-[1.65] text-[var(--home-muted)]">
            Panduan, studi kasus, dan cerita implementasi dari UPSENSE.
          </p>
        </div>
      </section>

      <div className="border-b border-[var(--home-line)]">
        <div className={`${styles.container} grid grid-cols-[minmax(0,1fr)] items-center gap-4 py-6 lg:grid-cols-[28.25%_minmax(0,1fr)] lg:gap-[25px]`}>
          <div role="search" aria-label="Pencarian Insights">
            <label className="flex items-center gap-2.5 rounded-[8px] border border-[var(--home-line)] px-3.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
              <Search className="size-5 shrink-0 text-zinc-950" aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={event => { setQuery(event.target.value); setPage(1); }}
                placeholder="Cari artikel atau topik…"
                aria-label="Cari artikel atau topik"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#3f3f46]"
              />
            </label>
          </div>
          <div role="group" aria-label="Filter topik" className="-mx-1 -my-1 flex gap-[9px] overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none]">
            {categories.map(label => (
              <button
                key={label}
                type="button"
                aria-pressed={category === label}
                onClick={() => { setCategory(label); setPage(1); }}
                className="h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-[var(--home-line)] bg-white px-[15px] text-[13px] font-medium text-[var(--home-muted)] hover:bg-[var(--home-tint)] aria-pressed:border-primary aria-pressed:bg-[#eaf1f8] aria-pressed:font-semibold aria-pressed:text-primary"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {featured && (
        <section aria-labelledby="featured-title" className={`${styles.container} py-12 lg:pt-14 lg:pb-[66px]`}>
          <p className={`${styles.eyebrow} !tracking-[1.2px]`}>PILIHAN EDITOR</p>
          <h2 id="featured-title" className="mt-2">Artikel Sorotan</h2>
          <article className="mt-6 grid items-center gap-6 lg:grid-cols-[54.87%_minmax(0,1fr)] lg:gap-[clamp(32px,4.445vw,64px)]">
            {featuredImage && (
              <Image src={featuredImage} alt="" width={676} height={354} className="aspect-[676/354] w-full rounded-[17px] object-cover" />
            )}
            <div className="grid justify-items-start gap-[13px]">
              <p className={`${styles.eyebrow} !tracking-[1.2px]`}>{featured.topic.toUpperCase()}</p>
              <h3 className="!text-[clamp(28px,4vw,42px)] !leading-[1.16] !tracking-[-1.35px]">{featured.title}</h3>
              <Link href={`/blog/${featured.slug}/`} className="relative inline-flex min-h-11 items-center gap-1 rounded-lg text-[13px] font-semibold text-primary hover:underline">
                Baca artikel<span className="sr-only"> {featured.title}</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </section>
      )}

      <section id="semua-artikel" aria-labelledby="archive-title" className="bg-[var(--home-tint)]">
        <div className={`${styles.container} grid gap-6 py-12 lg:grid-cols-[24.51%_minmax(0,1fr)] lg:gap-[clamp(30px,4.236vw,61px)] lg:pt-[62px] lg:pb-[66px]`}>
          <div className="grid content-start gap-2">
            <p className={`${styles.eyebrow} !tracking-[1.2px]`}>ARSIP</p>
            <h2 id="archive-title">Jelajahi Semua Insight</h2>
          </div>
          <div className="min-w-0">
            <p className="sr-only" role="status">
              {cmsUnavailable ? 'Artikel belum tersedia.' : `${archive.length} artikel dalam arsip.`}
            </p>
            {archive.length ? (
              <ol start={start + (featured ? 2 : 1)} aria-label="Arsip artikel">
                {archive.slice(start, start + pageSize).map((post, index) => (
                  <li key={post.slug} className="border-t border-[var(--home-line)]">
                    <Link href={`/blog/${post.slug}/`} className="group grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3 pt-4 pb-[18px] sm:gap-x-[17px]">
                      <span className="text-[11px] leading-[1.55] font-medium tracking-[0.6px] text-primary" aria-hidden="true">
                        {String(start + index + (featured ? 2 : 1)).padStart(2, '0')}
                      </span>
                      <div className="grid gap-1.5">
                        <p className={`${styles.eyebrow} !tracking-[1.2px]`}>{post.topic.toUpperCase()}</p>
                        <h3 className="break-words !text-[19px] !leading-[1.42] !tracking-[-0.2px] group-hover:underline sm:!text-[21px]">{post.title}</h3>
                      </div>
                      <ArrowUpRight className="size-[17px] text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="border-t border-[var(--home-line)] pt-4 text-[var(--home-muted)]">
                {cmsUnavailable
                  ? 'Artikel sementara tidak dapat dimuat. Silakan coba lagi nanti.'
                  : featured ? 'Belum ada artikel lain di arsip.' : 'Artikel tidak ditemukan.'}
              </p>
            )}
            {lastPage > 1 && (
              <nav aria-label="Navigasi halaman arsip" className="mt-6 flex flex-wrap items-center gap-3">
                <Button variant="outline" size="icon" className="size-11" disabled={page === 1} aria-label="Halaman sebelumnya" onClick={() => setPage(page - 1)}>
                  <ChevronLeft aria-hidden="true" />
                </Button>
                <span className="text-sm text-[var(--home-muted)]">Halaman {page} dari {lastPage}</span>
                <Button variant="outline" size="icon" className="size-11" disabled={page === lastPage} aria-label="Halaman berikutnya" onClick={() => setPage(page + 1)}>
                  <ChevronRight aria-hidden="true" />
                </Button>
              </nav>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
