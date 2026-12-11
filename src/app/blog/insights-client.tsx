'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import styles from '@/components/home/home.module.css';
import { Button } from '@/components/ui/button';
import type { BlogPostItem } from '@/data/blog-posts';

const categories = ['Semua', 'Transformasi Digital', 'ERP & Odoo', 'AI & Otomasi', 'Studi Kasus'] as const;
type Category = typeof categories[number];
type Article = Pick<BlogPostItem, 'slug' | 'title' | 'description' | 'image' | 'post_date' | 'featured' | 'tags' | 'blog_keywords'>;

const editorSlug = 'perusahaan-jasa-pembuatan-software-bekasi';
const guides = [
  'custom-learning-management-system-bangun-lms-perusahaan-anda-sekarang',
  'upsense-sukses-menerapkan-digital-transformasi-bill-of-material-di-tostem-indonesia',
  'implementasi-sistem-informasi-hr-attendance-mobile-manufacturing-enterprise',
];
const editorial = [
  { slug: editorSlug, cover: 'software-bekasi', title: 'Perusahaan Jasa Pembuatan Software Bekasi', summary: 'Software custom, ERP, dan aplikasi untuk kebutuhan pabrik dan bisnis di Bekasi.' },
  { slug: guides[0], cover: 'lms', title: 'Custom Learning Management System – Bangun LMS Perusahaan Anda Sekarang' },
  { slug: guides[1], cover: 'tostem', title: 'UPSENSE Sukses Menerapkan Digital Transformasi Bill of Material di TOSTEM Indonesia', label: 'Studi Kasus' },
  { slug: guides[2], cover: 'hr-attendance', title: 'Implementasi Sistem Informasi HR dan Attendance Berbasis Mobile untuk Perusahaan Manufacturing & Enterprise', label: 'Studi Kasus' },
  { slug: '10-rekomendasi-software-house-di-kota-bekasi-untuk-kebutuhan-digital-bisnis', cover: 'archive-0', label: 'Software House', title: '10 Rekomendasi Software House di Kota Bekasi', summary: 'Bandingkan 10 software house di Bekasi dan gunakan kriteria evaluasi untuk memilih mitra pengembangan.' },
  { slug: 'rekomendasi-perusahaan-it-bekasi-tuntuk-kebutuhan-bisnis-anda', cover: 'archive-1', label: 'Konsultasi IT', title: 'Rekomendasi Perusahaan IT Bekasi Tuntuk Kebutuhan Bisnis Anda', summary: 'Jelajahi penyedia software, infrastruktur jaringan, dan konsultasi IT di Bekasi.' },
  { slug: 'rekomendasi-jasa-it-software-house-kabupaten-bogor', cover: 'archive-2', label: 'Software House', title: 'Rekomendasi Jasa IT Software House Kabupaten Bogor', summary: 'Temukan penyedia jasa pengembangan website, aplikasi mobile, dan sistem enterprise di Bogor.' },
  { slug: 'rekomendasi-penyedia-pintu-dan-jendela-aluminium-luxury-berkualitas', cover: 'archive-3', label: 'Manufaktur', title: 'Rekomendasi Penyedia Pintu dan Jendela Aluminium Luxury Berkualitas Tinggi', summary: 'Kenali pilihan penyedia pintu dan jendela aluminium, termasuk TOSTEM, Morton, dan YKK AP.' },
  { slug: 'daftar-payment-gateway-terkemuka-indonesia', cover: 'archive-4', label: 'Pembayaran Digital', title: 'Daftar 10 Perusahaan Payment Gateway Terkemuka di Indonesia', summary: 'Bandingkan 10 penyedia berdasarkan metode pembayaran, integrasi, keamanan, dan rekonsiliasi.' },
  { slug: 'pentingnya-audit-trail-dalam-aplikasi-enterprise', cover: 'audit-trail', label: 'Keamanan Enterprise', title: 'Audit Trail: Fondasi Keamanan, Kepatuhan, dan Akuntabilitas Aplikasi Enterprise yang Sering Terabaikan', summary: 'Pahami peran audit trail dalam merekam aktivitas, menelusuri insiden, dan mendukung kepatuhan.' },
];

const pageSize = 6;
const cardSizes = '(min-width: 1440px) 397px, (min-width: 1024px) 28vw, (min-width: 640px) 42vw, 86vw';
const cardGrid = 'grid gap-x-5 gap-y-[18px] sm:grid-cols-2 lg:grid-cols-3';
const readLink = 'inline-flex min-h-11 min-w-11 items-center gap-1 rounded-sm text-[11px] font-semibold text-primary hover:underline';
const titleLink = 'inline-flex min-h-11 items-center rounded-sm decoration-1 underline-offset-4 hover:underline focus-visible:underline sm:min-h-0';
const cardEffect = 'hover:shadow-md focus-within:shadow-md motion-safe:transition-shadow';
const dateFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' });

function getCategory(post: Article): Exclude<Category, 'Semua'> {
  const topics = [post.title, ...(post.tags ?? [])].join(' ');
  if (/\b(studi kasus|case stud(?:y|ies))\b/i.test(topics)) return 'Studi Kasus';
  if (/\b(erp|odoo)\b/i.test(topics)) return 'ERP & Odoo';
  if (/\b(ai|artificial intelligence|otomasi|otomatisasi|automation)\b/i.test(topics)) return 'AI & Otomasi';
  return 'Transformasi Digital';
}

function toCard(post: Article) {
  const position = editorial.findIndex(item => item.slug === post.slug);
  const edit = editorial[position];
  const topic = edit?.label === 'Studi Kasus' ? 'Studi Kasus' : edit ? 'Transformasi Digital' : getCategory(post);
  return {
    ...post,
    title: edit?.title ?? post.title,
    summary: edit?.summary ?? post.description,
    cover: edit ? `/insights/${edit.cover}.webp` : post.image,
    label: edit?.label ?? topic,
    topic,
    rank: position < 0 ? editorial.length : position,
  };
}

type Card = ReturnType<typeof toCard>;

function ArticleDate({ value }: { value: string }) {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? <time dateTime={new Date(timestamp).toISOString()}>{dateFormat.format(timestamp)}</time> : null;
}

function ArticleCard({ post, guide = false }: { post: Card; guide?: boolean }) {
  const href = `/blog/${encodeURIComponent(post.slug)}/`;
  return (
    <article className={`flex min-w-0 flex-col rounded-xl border border-[var(--home-line)] bg-white hover:border-[#a9bccf] focus-within:border-[#a9bccf] ${cardEffect} ${guide ? 'lg:min-h-[325px]' : 'lg:min-h-[344px]'}`}>
      {post.cover && <Image src={post.cover} alt="" width={397} height={157} sizes={cardSizes} className="aspect-[397/157] w-full rounded-t-[11px] object-cover" />}
      <div className="grid content-start gap-1.5 px-[15px] pt-3 pb-1">
        <p className={`${styles.eyebrow} !tracking-[0.75px]`}>{post.label}</p>
        <h3 className={`[overflow-wrap:anywhere] !tracking-normal ${guide ? '!text-[17px] !leading-[1.39]' : '!text-base !leading-[1.32] !font-semibold'}`}>
          <Link href={href} className={`${titleLink} hover:text-primary focus-visible:text-primary`}>{post.title}</Link>
        </h3>
        {!guide && post.summary && <p className="text-sm leading-[1.52] text-[var(--home-muted)] lg:text-xs">{post.summary}</p>}
      </div>
      <div className={`mt-auto flex flex-wrap items-center gap-x-2 px-[15px] text-[11px] font-medium text-[var(--home-muted)] ${guide ? 'justify-between' : ''}`}>
        {guide && <ArticleDate value={post.post_date} />}
        <Link href={href} className={readLink}>
          Baca artikel<span className="sr-only"> {post.title}</span><ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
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

  const articles = initialPosts.map(toCard).sort((a, b) => a.rank - b.rank || Date.parse(b.post_date) - Date.parse(a.post_date));
  const featured = articles.find(post => post.slug === editorSlug) ?? articles.find(post => post.featured) ?? articles[0];
  const term = query.trim().toLowerCase();
  const browsing = !term && category === 'Semua';
  const selected = browsing ? articles.filter(post => post !== featured && guides.includes(post.slug)) : [];
  const archive = articles.filter(post =>
    (!browsing || (post !== featured && !selected.includes(post))) &&
    (category === 'Semua' || category === post.topic) &&
    (!term || [post.title, post.summary, post.description, post.label, post.topic, post.blog_keywords, ...(post.tags ?? [])].some(text => text.toLowerCase().includes(term)))
  );
  const lastPage = Math.max(1, Math.ceil(archive.length / pageSize));
  const start = (page - 1) * pageSize;

  return (
    <>
      <section aria-labelledby="insights-title" className="bg-[var(--home-tint)]">
        <div className={`${styles.container} grid gap-7 pt-9 pb-8 lg:gap-[31px] lg:pt-[47px] lg:pb-10`}>
          <div className="grid gap-2.5">
            <p className={`${styles.eyebrow} !text-[11px] !leading-[1.48] !tracking-[1.45px]`}>UPSENSE / INSIGHTS</p>
            <h1 id="insights-title" className="text-[clamp(36px,6vw,58px)] leading-[1.1] tracking-[-0.0465em]">Wawasan untuk keputusan digital</h1>
            <p className="text-base leading-[1.48] text-[var(--home-muted)]">Panduan, studi kasus, dan cerita implementasi dari UPSENSE.</p>
          </div>
          {featured && (
            <article aria-labelledby="featured-title" className={`grid items-center gap-5 rounded-[15px] bg-[#102843] p-4 sm:p-6 ${cardEffect} ${featured.cover ? 'lg:grid-cols-[55.32%_minmax(0,1fr)] lg:gap-11' : ''}`}>
              {featured.cover && <Image src={featured.cover} alt="" width={655} height={320} sizes="(min-width: 1440px) 655px, (min-width: 1024px) 46vw, 85vw" loading="eager" className="aspect-[655/320] w-full rounded-[10px] object-cover" />}
              <div className="grid min-w-0 justify-items-start gap-[17px]">
                <p className={`${styles.eyebrow} !tracking-[1.3px] !text-[#bcd4ec]`}>01 / PILIHAN EDITOR</p>
                <h2 id="featured-title" className="!text-[clamp(26px,4vw,36px)] !leading-[1.19] !tracking-[-1.1px] !text-white [overflow-wrap:anywhere]">
                  <Link href={`/blog/${encodeURIComponent(featured.slug)}/`} className={`${titleLink} focus-visible:!outline-white`}>{featured.title}</Link>
                </h2>
                <p className="text-[15px] leading-[1.48] text-[#e0ecf7]">{featured.summary}</p>
                <p className="text-[11px] font-medium text-[#bcd4ec]"><ArticleDate value={featured.post_date} /></p>
                <Button asChild variant="outline" className="min-h-11 rounded-[7px] border-transparent bg-[#f0f5fa] px-3 text-xs font-semibold text-primary lg:min-h-0 lg:h-10">
                  <Link href={`/blog/${encodeURIComponent(featured.slug)}/`} className="focus-visible:!outline-white">
                    Baca artikel<span className="sr-only"> {featured.title}</span><ArrowUpRight className="size-[17px]" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </article>
          )}
        </div>
      </section>

      <div className="border-b border-[var(--home-line)]">
        <div className={`${styles.container} flex flex-col gap-3 py-[18px] lg:flex-row lg:items-center lg:justify-between`}>
          <div role="search" aria-label="Pencarian Insights" className="w-full lg:max-w-[340px]">
            <label className="flex items-center gap-[9px] rounded-[7px] border border-[var(--home-line)] px-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
              <Search className="size-[17px] shrink-0 text-[var(--home-muted)]" aria-hidden="true" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={event => { setQuery(event.target.value); setPage(1); }}
                placeholder="Cari artikel atau topik…"
                aria-label="Cari artikel atau topik"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-[13px] font-medium outline-none placeholder:text-[var(--home-muted)] lg:min-h-[41px]"
              />
            </label>
          </div>
          <div role="group" aria-label="Filter topik" className="flex flex-wrap gap-2">
            {categories.map(label => (
              <button
                key={label}
                type="button"
                aria-pressed={category === label}
                onClick={() => { setCategory(label); setPage(1); }}
                className="h-11 min-w-11 cursor-pointer rounded-full border border-[var(--home-line)] px-3 text-xs font-medium text-[var(--home-muted)] hover:bg-[var(--home-tint)] aria-pressed:border-primary aria-pressed:bg-[#e9f2fa] aria-pressed:font-semibold aria-pressed:text-primary lg:h-9"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {selected.length > 0 && (
        <section aria-labelledby="guide-title" className={`${styles.container} grid gap-[23px] py-10 lg:pt-[46px] lg:pb-[52px]`}>
          <h2 id="guide-title" className="!text-[clamp(30px,4vw,38px)] !leading-[1.2] !tracking-[-0.85px]">Panduan &amp; studi kasus</h2>
          <div className={cardGrid}>{selected.map(post => <ArticleCard key={post.slug} post={post} guide />)}</div>
        </section>
      )}

      <section id="semua-artikel" aria-labelledby="archive-title" className="bg-[var(--home-tint)]">
        <div className={`${styles.container} grid gap-[22px] py-10 lg:pt-[47px] lg:pb-[53px]`}>
          <h2 id="archive-title" className="!text-[clamp(30px,4vw,37px)] !leading-[1.17] !tracking-[-0.8px]">Bacaan lainnya</h2>
          <p className="sr-only" role="status">
            {cmsUnavailable ? 'Artikel belum tersedia.' : `${archive.length} artikel ditemukan. Halaman ${page} dari ${lastPage}.`}
          </p>
          {archive.length ? (
            <div className={cardGrid}>{archive.slice(start, start + pageSize).map(post => <ArticleCard key={post.slug} post={post} />)}</div>
          ) : (
            <p className="border-t border-[var(--home-line)] pt-4 text-[var(--home-muted)]">
              {cmsUnavailable ? 'Artikel sementara tidak dapat dimuat. Silakan coba lagi nanti.'
                : browsing && featured ? 'Belum ada artikel lain di arsip.' : 'Artikel tidak ditemukan.'}
            </p>
          )}
          {lastPage > 1 && (
            <nav aria-label="Navigasi halaman arsip" className="flex flex-wrap items-center gap-3">
              <Button variant="outline" size="icon" className="size-11" aria-disabled={page === 1} aria-label="Halaman sebelumnya" onClick={() => setPage(Math.max(1, page - 1))}>
                <ChevronLeft aria-hidden="true" />
              </Button>
              <span className="text-sm text-[var(--home-muted)]">Halaman {page} dari {lastPage}</span>
              <Button variant="outline" size="icon" className="size-11" aria-disabled={page === lastPage} aria-label="Halaman berikutnya" onClick={() => setPage(Math.min(lastPage, page + 1))}>
                <ChevronRight aria-hidden="true" />
              </Button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
