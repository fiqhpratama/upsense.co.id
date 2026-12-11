import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Database, Headphones, Layers, PanelsTopLeft, Rocket, Smartphone, Workflow } from 'lucide-react';
import { HomeFooter, HomeHeader } from '@/components/home/chrome';
import styles from '@/components/home/home.module.css';
import { Button } from '@/components/ui/button';
import { getCmsBlogPost, getCmsBlogPosts } from '@/lib/cms-insights';
import layout from './article.module.css';

type PageProps = { params: Promise<{ slug: string }> };

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
const siteUrl = 'https://www.upsense.co.id';
const articleUrl = (slug: string) => `${siteUrl}/blog/${encodeURIComponent(slug)}/`;
const isHtml = (value: string) => /<\/?[a-z][\s\S]*>/i.test(value);
const serializeJsonLd = (value: object) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const dateFormat = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Jakarta' });

export const dynamicParams = true;
export const revalidate = 60;

const sidebarServices = [
  { name: 'Custom Software Development', href: '/services/layanan-customisasi-software-bisnis/', icon: Layers },
  { name: 'Workflow & Automation', href: '/services/analytic-solutions/', icon: Workflow },
  { name: 'Website Development', href: '/services/layanan-pengembangan-website/', icon: PanelsTopLeft },
  { name: 'ERP Customization', href: '/services/odoo-erp-customization/', icon: Database },
  { name: 'Mobile App Development', href: '/services/layanan-pembuatan-aplikasi-mobile/', icon: Smartphone },
  { name: 'MVP Development', href: '/services/software-development/', icon: Rocket },
  { name: 'Maintenance & Support', href: '/services/cloud-devops/', icon: Headphones },
];

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getCmsBlogPost((await params).slug);
  if (!post) return {};
  const title = post.seo?.metaTitle || post.title;
  const description = post.seo?.metaDescription || post.description;
  const url = articleUrl(post.slug);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title, description, url, images: [{ url: post.image, alt: post.title }] },
    twitter: { card: 'summary_large_image', title, description, images: [post.image] },
  };
}

function ArticleDate({ value }: { value: string }) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time> : null;
}

export default async function BlogArticlePage({ params }: PageProps) {
  const post = await getCmsBlogPost((await params).slug);
  if (!post) notFound();

  const posts = await getCmsBlogPosts().catch((error) => {
    console.warn('Unable to load related articles from CMS:', error);
    return null;
  });
  const related = (posts ?? []).filter(item => item.slug !== post.slug).slice(0, 3);
  const initials = post.post_by.trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0).toUpperCase()).join('');
  const url = articleUrl(post.slug);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${url}#article`, headline: post.title,
    description: post.seo?.metaDescription || post.description, image: [post.image], datePublished: post.post_date,
    ...(post.modified_date ? { dateModified: post.modified_date } : {}),
    author: { '@type': 'Person', name: post.post_by },
    publisher: { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'UPSENSE', url: siteUrl },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url }, url,
  };

  return (
    <div className={`${jakarta.className} ${styles.home} [--color-brand-primary:#013e77] [--color-primary:#013e77] [&>footer>div>p]:mt-7 [&>footer>div>p]:pt-7`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <HomeHeader activeHref="/blog/" />
      <main id="main-content" tabIndex={-1}>
        <article aria-labelledby="article-title">
          <header className="bg-[#102843]">
            <div className={`${styles.container} grid gap-6 pt-6 pb-10 lg:gap-[31px] lg:pt-[31px] lg:pb-[55px]`}>
              <nav aria-label="Kembali ke Insights" className="border-b border-white/20 pb-3 lg:pb-[15px]">
                <Button asChild variant="outline" className="min-h-11 min-w-[116px] rounded-[7px] border-[#a9bccf] bg-[#f0f5fa] text-[13px] font-semibold text-primary lg:min-h-0 lg:h-10">
                  <Link href="/blog/" className="focus-visible:!outline-white"><ArrowLeft className="size-4" aria-hidden="true" /> Kembali</Link>
                </Button>
              </nav>
              <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_39.61%] lg:gap-[clamp(30px,3.82vw,55px)]">
                <div className="grid min-w-0 gap-6">
                  <div className="grid gap-[17px]">
                    <h1 id="article-title" className="text-[clamp(32px,4.3vw,47px)] leading-[1.13] tracking-[-0.038em] !text-white [overflow-wrap:anywhere]">{post.title}</h1>
                    <p className="text-[15px] leading-[1.66] text-[#dce8f4]">{post.description}</p>
                  </div>
                  <div className="flex items-center gap-[11px]">
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#dfebf6] text-[11px] font-semibold text-primary">{initials}</span>
                    <div className="grid gap-px text-[11px] leading-[1.5] text-[#b5cce3]">
                      <p className="text-[13px] font-semibold text-white">{post.post_by}</p>
                      <ArticleDate value={post.post_date} />
                    </div>
                  </div>
                </div>
                {post.image && <Image src={post.image} alt="" width={488} height={335} sizes="(min-width: 1440px) 488px, (min-width: 1024px) 34vw, 86vw" priority className="aspect-[488/335] w-full rounded-[11px] object-cover" />}
              </div>
            </div>
          </header>

          <div className={`${styles.container} grid items-start gap-8 py-10 lg:grid-cols-[21.59%_minmax(0,1fr)] lg:gap-[clamp(32px,4.65vw,67px)] lg:pt-[53px] lg:pb-[65px]`}>
            <div className="grid min-w-0 max-w-[760px] gap-[25px] lg:col-start-2 lg:row-start-1">
              {isHtml(post.content) ? (
                <div className={layout.prose} dangerouslySetInnerHTML={{ __html: post.content }} />
              ) : (
                <div className={layout.prose}><p className="whitespace-pre-line">{post.content}</p></div>
              )}
              {!!post.tags?.length && (
                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--home-line)] pt-4">
                  <span className="text-[10px] font-medium tracking-[0.7px] text-[var(--home-muted)]">TOPIK:</span>
                  <ul aria-label="Topik artikel" className="flex flex-wrap gap-[7px]">
                    {post.tags.map(tag => <li key={tag} className="rounded-full border border-[var(--home-line)] bg-[var(--home-tint)] px-[11px] py-[7px] text-[11px] text-primary [overflow-wrap:anywhere]">{tag}</li>)}
                  </ul>
                </div>
              )}
              <div className="flex min-w-0 items-start gap-[15px] rounded-[14px] border border-[var(--home-line)] px-4 py-[21px] sm:px-[22px]">
                <span aria-hidden="true" className="grid size-[54px] shrink-0 place-items-center rounded-full bg-[#102843] text-[17px] font-semibold text-white">{initials}</span>
                <div className="min-w-0 space-y-1 [overflow-wrap:anywhere]">
                  <p className={`${styles.eyebrow} !tracking-[1px]`}>Ditulis oleh</p>
                  <p className="text-[17px] font-semibold text-[var(--home-heading)]">{post.post_by}</p>
                  <p className="text-[13px] leading-[1.6] text-[var(--home-muted)]">Tim UPSENSE — menulis tentang software custom, ERP, dan transformasi digital untuk bisnis.</p>
                </div>
              </div>
            </div>

            <aside aria-labelledby="article-services" className="min-w-0 rounded-[13px] border border-[var(--home-line)] lg:col-start-1 lg:row-start-1">
              <Image src="/insights/service-directory.webp" alt="" width={266} height={151} sizes="(min-width: 1440px) 266px, (min-width: 1024px) 19vw, 90vw" className="aspect-[266/151] w-full rounded-t-[12px] object-cover" />
              <div className="px-[15px] pt-[17px] pb-2.5">
                <h2 id="article-services" className="!text-[19px] !leading-[1.5] !font-semibold !tracking-[-0.35px]">Layanan UPSENSE</h2>
                <p className="mt-[5px] mb-3 text-xs leading-[1.45] font-medium text-[var(--home-muted)] lg:text-[11px]">Dari software khusus hingga dukungan setelah rilis.</p>
                <ul>
                  {sidebarServices.map(({ name, href, icon: Icon }) => (
                    <li key={href} className="border-t border-[#e2eaf2]">
                      <Link href={href} className="flex min-h-11 min-w-11 items-center gap-2 rounded-sm py-2 text-sm font-medium text-[var(--home-heading)] hover:underline lg:min-h-[47px] lg:text-[11px]">
                        <span className="grid size-7 shrink-0 place-items-center rounded bg-[#edf4fa] text-primary"><Icon className="size-[15px]" aria-hidden="true" /></span>
                        <span className="flex-1">{name}</span>
                        <ArrowUpRight className="size-[13px] shrink-0 text-primary" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </article>

        <section aria-labelledby="article-consultation" className={`${styles.container} pb-10 lg:pb-[58px]`}>
          <div className="grid items-center gap-5 rounded-xl bg-[#102843] px-5 py-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-[50px] lg:px-[30px] lg:py-[26px]">
            <div className="grid gap-2">
              <h2 id="article-consultation" className="!text-[clamp(25px,3vw,31px)] !leading-[1.2] !tracking-normal !text-white">Butuh solusi digital untuk bisnis Anda?</h2>
              <p className="text-[15px] leading-[1.5] text-[#e0e9f5]">Diskusikan kebutuhan sistem, proses, atau transformasi digital bersama tim UPSENSE. Konsultasi awal gratis, tanpa komitmen.</p>
            </div>
            <Button asChild variant="outline" className="min-h-11 justify-self-start rounded-[7px] bg-white px-[15px] text-xs font-semibold text-primary">
              <Link href="/contact/" className="focus-visible:!outline-white">Hubungi UPSENSE <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="article-related" className="bg-[var(--home-tint)]">
            <div className={`${styles.container} grid gap-[23px] pt-[43px] pb-[53px]`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="article-related" className="!text-[clamp(30px,4vw,38px)] !leading-[1.2] !tracking-[-0.7px]">Artikel Terkait</h2>
                <Link href="/blog/" className="inline-flex min-h-11 min-w-11 items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline">Lihat Blog <ArrowRight className="size-4" aria-hidden="true" /></Link>
              </div>
              <div className="grid gap-[19px] sm:grid-cols-2 lg:grid-cols-3">
                {related.map(item => (
                  <article key={item.slug} className="flex min-w-0 flex-col rounded-[14px] bg-white hover:shadow-md focus-within:shadow-md motion-safe:transition-shadow lg:min-h-[396px]">
                    {item.image && <Image src={item.image} alt="" width={398} height={160} sizes="(min-width: 1440px) 398px, (min-width: 1024px) 28vw, (min-width: 640px) 42vw, 86vw" className="aspect-[398/160] w-full rounded-t-[14px] object-cover" />}
                    <div className="grid gap-[7px] px-[17px] pt-4 [overflow-wrap:anywhere]">
                      <p className="text-[10px] font-medium tracking-[0.6px] text-primary"><ArticleDate value={item.post_date} /></p>
                      <h3 className="!text-base !leading-[1.36] !font-semibold !tracking-normal">
                        <Link
                          href={`/blog/${encodeURIComponent(item.slug)}/`}
                          className="inline-flex min-h-11 items-center rounded-sm decoration-1 underline-offset-4 hover:text-primary hover:underline focus-visible:text-primary focus-visible:underline sm:min-h-0"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-[13px] leading-[1.55] text-[var(--home-muted)]">{item.description}</p>
                    </div>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 px-[17px] text-[11px] font-semibold">
                      <p className="min-w-0 text-[var(--home-heading)] [overflow-wrap:anywhere]">{item.post_by}</p>
                      <Link href={`/blog/${encodeURIComponent(item.slug)}/`} className="inline-flex min-h-11 min-w-11 items-center gap-1 rounded-sm text-primary hover:underline">
                        Baca artikel<span className="sr-only"> {item.title}</span><ArrowUpRight className="size-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <HomeFooter description="Partner transformasi digital: IT consulting dan software development berbasis di Jakarta." />
    </div>
  );
}
