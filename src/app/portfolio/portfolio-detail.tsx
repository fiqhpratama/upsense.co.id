import Image from 'next/image';
import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ArrowLeft, Check } from 'lucide-react';
import { ContactBanner, HomeFooter, HomeHeader } from '@/components/home/chrome';
import styles from '@/components/home/home.module.css';
import { services } from '@/data/services';
import type { PortfolioContent } from '@/lib/portfolio-content';
import layout from './portfolio-detail.module.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });

const tostemSlug = 'bill-of-materials-manufaktur';

const previews: Record<string, number> = {
  'estimator-jendela-pintu-aluminium': 0,
  [tostemSlug]: 1,
  'tunggal-idaman-abdi-inventory-inbound': 2,
  'tostem-elevation-sales-distributor-order': 3,
  'sistem-anggaran-pengeluaran': 4,
  'awl-syirkah-and-gold-sell': 5,
  'point-of-sales-inventory-system': 6,
  'website-company-profil-e-catalogue': 7,
};

const tostemChapters = [
  {
    section: 'Project Background',
    label: '01 / KONTEKS',
    title: 'Latar Belakang',
    text: 'Produk pintu dan jendela aluminium memiliki struktur komponen bertingkat. TOSTEM membutuhkan satu alur yang menghubungkan perhitungan kebutuhan material dengan supply chain.',
  },
  {
    section: 'Business Challenges',
    label: '02 / TANTANGAN',
    title: 'Tantangan Bisnis',
    text: 'Multi-Level BOM dan partial process engineering harus terhubung dengan sourcing, procurement, kontrol persediaan, dan kebutuhan pemesanan ulang.',
  },
  {
    section: 'Solution Overview',
    label: '03 / SOLUSI',
    title: 'Solusi UPSENSE',
    text: 'UPSENSE mengembangkan aplikasi web yang mengotomatisasi perhitungan komponen produk dan menghubungkannya dengan aktivitas rantai pasok. Sistem mendukung Reorder Point, Zero Waste, dan Yield Rates.',
  },
  {
    section: 'Business Impact',
    label: '04 / DAMPAK',
    title: 'Dampak Bisnis',
    text: 'Perhitungan kebutuhan komponen, pengadaan, kontrol persediaan, dan distribusi dapat dikelola dalam satu sistem yang lebih terstruktur.',
  },
];

const tostemCapabilities = [
  'Multi-Level BOM',
  'Partial Process Engineering',
  'Sourcing & Procurement',
  'Inventory Control',
  'Reorder Point',
  'Zero Waste & Yield Rates',
];

const sectionColumns = 'grid gap-6 lg:grid-cols-[22.08%_minmax(0,1fr)] lg:gap-[clamp(30px,4.58vw,66px)]';

const listItems = (copy: string[] = []) => copy.filter(item => item.startsWith('- ')).map(item => item.slice(2));

function StoryCopy({ copy }: { copy: string[] }) {
  const blocks: (string | string[])[] = [];
  for (const paragraph of copy) {
    if (!paragraph.startsWith('- ')) {
      blocks.push(paragraph);
      continue;
    }
    const last = blocks.at(-1);
    if (Array.isArray(last)) last.push(paragraph.slice(2));
    else blocks.push([paragraph.slice(2)]);
  }

  return (
    <div className="grid gap-3">
      {blocks.map((block, index) => {
        if (Array.isArray(block)) {
          return <ul key={index} className="list-disc space-y-1 pl-5">{block.map(item => <li key={item}>{item}</li>)}</ul>;
        }
        if (block.startsWith('### ')) {
          const [title, ...body] = block.slice(4).split('\n');
          return (
            <div key={index}>
              <h4 className="font-medium text-[var(--home-heading)]">{title}</h4>
              {body.length > 0 && <p>{body.join(' ')}</p>}
            </div>
          );
        }
        if (block.startsWith('> ')) {
          return <blockquote key={index} className="border-l border-[var(--home-line)] pl-4">{block.slice(2)}</blockquote>;
        }
        return <p key={index}>{block}</p>;
      })}
    </div>
  );
}

export default function PortfolioDetail({ portfolio, projects }: { portfolio: PortfolioContent; projects: PortfolioContent[] }) {
  const isTostem = portfolio.slug === tostemSlug;
  const title = isTostem ? 'TOSTEM Bill of Materials & Supply Chain Management' : portfolio.title;
  const description = isTostem
    ? 'Sistem yang digunakan oleh TOSTEM, merek global penyedia pintu dan jendela aluminium premium di bawah naungan LIXIL Group.'
    : portfolio.overview[0];
  const preview = previews[portfolio.slug];
  const image = preview === undefined ? portfolio.heroImage || portfolio.thumbnail : `/portfolio/portfolio-preview-${preview}.webp`;
  const chapters = tostemChapters.map(({ section, label, title, text }) => ({
    section,
    label,
    title,
    copy: isTostem ? [text] : portfolio.sections[section] ?? [],
  }));
  const capabilities = isTostem ? tostemCapabilities.map(title => ({ title, content: [] })) : portfolio.highlights;
  const technology = portfolio.sections['Technology & Technical Overview'];
  const expenseCategories = portfolio.sections['Expense Categories'];
  const related = isTostem ? [] : [
    {
      title: 'Layanan terkait',
      links: listItems(portfolio.sections['Related Services']).map(label => ({
        label, href: services.find(service => service.title === label)?.href,
      })),
    },
    {
      title: 'Proyek terkait',
      links: listItems(portfolio.sections['Related Projects']).map(label => {
        const project = projects.find(project => (project.cardTitle ?? project.title) === label);
        return { label, href: project ? `/portfolio/${project.slug}/` : undefined };
      }),
    },
  ].filter(group => group.links.length > 0);

  return (
    <div className={`${jakarta.className} ${styles.home} ${layout.detail} [--color-brand-primary:#013e77] [--color-primary:#013e77]`}>
      <HomeHeader activeHref="/portfolio/" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="portfolio-detail-title" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} pt-5 pb-12 lg:pt-[34px] lg:pb-[72px]`}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1 text-xs leading-[1.5] font-medium text-[var(--home-muted)]">
              <Link href="/portfolio/" className={`${styles.touchLink} hover:underline`}>Portofolio</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{portfolio.cardTitle ?? portfolio.title}</span>
            </nav>
            <div className={`mt-5 grid items-center gap-7 lg:mt-[52px] ${image ? 'lg:grid-cols-[minmax(0,1fr)_49.51%] lg:gap-[clamp(30px,4.305vw,62px)]' : ''}`}>
              <div className="grid min-w-0 gap-[22px] lg:pt-[39px]">
                <h1 id="portfolio-detail-title" className="text-[clamp(36px,5.5vw,54px)] leading-[1.1] tracking-[-0.0362em] [overflow-wrap:anywhere] lg:text-[clamp(38px,4.03vw,58px)]">
                  {title}
                </h1>
                <p className="max-w-[448px] text-base leading-[1.65] text-[var(--home-muted)]">
                  {description}
                </p>
              </div>
              {image && (
                <Image
                  src={image}
                  alt={`Tampilan sistem ${portfolio.cardTitle ?? portfolio.title}`}
                  width={610}
                  height={422}
                  sizes="(min-width: 1440px) 610px, (min-width: 1024px) 43vw, 86vw"
                  priority
                  className="aspect-[610/422] w-full rounded-[18px] border border-[var(--home-line)] object-contain"
                />
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby="portfolio-story" className={`${styles.container} ${sectionColumns} py-12 lg:pt-[88px] lg:pb-[94px]`}>
          <h2 id="portfolio-story" className={layout.sectionTitle}>Studi kasus</h2>
          <div>
            {chapters.map(chapter => chapter.copy.length > 0 && (
              <div key={chapter.label} className="grid gap-3 border-t border-[var(--home-line)] py-5 md:grid-cols-[minmax(0,27.74%)_minmax(0,1fr)] md:gap-7 lg:pt-[29px] lg:pb-[30px]">
                <div className="grid content-start gap-[7px]">
                  <p className={layout.eyebrow}>{chapter.label}</p>
                  <h3 className="!text-[clamp(24px,2.16vw,31px)] !leading-[1.16] !font-normal !tracking-[-0.65px]">{chapter.title}</h3>
                </div>
                <div className="grid min-w-0 gap-5 text-base leading-[1.7] text-[var(--home-muted)]">
                  <StoryCopy copy={chapter.copy} />
                  {!isTostem && chapter.section === 'Solution Overview' && (
                    <>
                      {technology?.length > 0 && (
                        <div className="grid gap-2">
                          <h4 className="font-semibold text-[var(--home-heading)]">Teknologi dan rancangan sistem</h4>
                          <StoryCopy copy={technology} />
                        </div>
                      )}
                      {expenseCategories?.length > 0 && (
                        <div className="grid gap-2">
                          <h4 className="font-semibold text-[var(--home-heading)]">Kategori pengeluaran</h4>
                          <StoryCopy copy={expenseCategories} />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="portfolio-capabilities" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} ${sectionColumns} py-12 lg:pt-[60px] lg:pb-[62px]`}>
            <div className="grid content-start justify-items-start gap-[9px]">
              <p className={layout.eyebrow}>RINGKASAN SISTEM</p>
              <h2 id="portfolio-capabilities" className={layout.sectionTitle}>Kapabilitas utama</h2>
              <Link href="/portfolio/" className="inline-flex min-h-11 items-center gap-[9px] rounded-lg text-[13px] font-semibold text-primary hover:underline">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Kembali ke Portofolio
              </Link>
            </div>
            <ul className="grid content-start sm:grid-cols-2 sm:gap-x-8">
              {capabilities.map(({ title, content }) => (
                <li key={title} className="grid content-start grid-cols-[14px_minmax(0,1fr)] gap-x-[11px] gap-y-1 border-t border-[var(--home-line)] py-3.5 leading-[1.5] text-[var(--home-heading)]">
                  <Check className="mt-1 size-3.5 text-primary" aria-hidden="true" />
                  <span>{title}</span>
                  {content.map(paragraph => (
                    <p key={paragraph} className="col-start-2 text-sm text-[var(--home-muted)]">{paragraph}</p>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {related.length > 0 && (
          <div className={`${styles.container} grid gap-6 pt-12 sm:grid-cols-2`}>
            {related.map(group => (
              <section key={group.title} aria-label={group.title} className="border-t border-[var(--home-line)] pt-4">
                <h2 className="!text-xl">{group.title}</h2>
                <ul className="mt-2 text-[var(--home-muted)]">
                  {group.links.map(({ label, href }) => (
                    <li key={label}>
                      {href ? <Link href={href} className="inline-flex min-h-11 items-center py-2 text-primary hover:underline">{label}</Link> : <p className="py-2">{label}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <ContactBanner
          eyebrow="Mulai dari Discovery Call"
          description="Hubungi tim sales kami untuk konsultasi dan diskusi proyek. Siap membangun sistem yang siap berkembang bersama bisnis Anda."
          spacing="py-12 lg:pt-[72px] lg:pb-[74px]"
        />
      </main>
      <HomeFooter description="Partner transformasi digital: IT consulting dan software development berbasis di Jakarta." />
    </div>
  );
}
