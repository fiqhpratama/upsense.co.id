import Image from 'next/image';
import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { HomeFooter, HomeHeader } from '@/components/home/chrome';
import styles from '@/components/home/home.module.css';
import { Button } from '@/components/ui/button';
import { buildServiceJsonLd, renderJsonLd } from '@/lib/structured-data';
import layout from '../portfolio/portfolio-detail.module.css';
import local from './service-detail.module.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
const columns = 'grid gap-6 lg:grid-cols-[22.08%_minmax(0,1fr)] lg:gap-[clamp(30px,4.58vw,66px)]';
const row = 'grid gap-3 border-t border-[var(--home-line)] py-5 md:grid-cols-[27.74%_minmax(0,1fr)] md:gap-7 lg:py-[29px]';
const rowTitle = '!text-[clamp(22px,2.16vw,31px)] !leading-[1.16] !font-normal !tracking-[-0.65px]';
const defaultContact = {
  title: 'Strategic Inquiry? Our Executive Team is Prepared to Assist.',
  text: 'We provide comprehensive technical resources to enhance your operational efficiency and institutional effectiveness through mission-critical digital solutions.',
  action: 'ENGAGE OUR TEAM',
};

type Item = { title?: string; text: string };
type Group = { label?: string; title: string; items: Item[] };
type Service = {
  name: string;
  title: string;
  description: string;
  label?: string;
  image: { src: string; alt: string };
  action: string;
  overview: { label?: string; title: string; paragraphs: string[] };
  chapters: Group[];
  capabilities: Group[];
  contact?: typeof defaultContact;
  serviceType?: string | string[];
  schemaDescription?: string;
};

export default function ServiceDetail({ service, url, schemaDescription }: {
  service: Service;
  url: string;
  schemaDescription?: string | null;
}) {
  const { overview, image, contact = defaultContact } = service;
  const imageSizes = '(min-width: 1440px) 610px, (min-width: 1024px) 43vw, 86vw';
  const schema = {
    ...buildServiceJsonLd({ name: service.name, description: service.schemaDescription ?? schemaDescription ?? service.description, url }),
    image: new URL(image.src, url).href,
    serviceType: service.serviceType ?? service.name,
  };

  return (
    <div className={`${jakarta.className} ${styles.home} ${layout.detail} ${local.detail} [--color-brand-primary:#013e77] [--color-primary:#013e77]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={renderJsonLd(schema)} />
      <HomeHeader activeHref="/services/" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="service-detail-title" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} pt-5 pb-12 lg:pt-[34px] lg:pb-[72px]`}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[var(--home-muted)]">
              <Link href="/services/" className="inline-flex min-h-11 min-w-11 items-center rounded-sm hover:underline">Layanan</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.name}</span>
            </nav>
            <div className="mt-5 grid items-center gap-7 lg:mt-[26px] lg:grid-cols-[minmax(0,1fr)_49.51%] lg:gap-[clamp(30px,4.305vw,62px)]">
              <div className="grid min-w-0 justify-items-start gap-5">
                {service.label && <p className={styles.eyebrow}>{service.label}</p>}
                <h1 id="service-detail-title" className="text-[clamp(36px,5.5vw,54px)] leading-[1.1] tracking-[-0.0362em] [overflow-wrap:anywhere] lg:text-[clamp(38px,4.03vw,58px)]">
                  {service.title}
                </h1>
                <p className="max-w-[490px] text-base leading-[1.65] text-[var(--home-muted)]">{service.description}</p>
                <Button asChild className="min-h-11 min-w-11 rounded-[8px] whitespace-normal">
                  <Link href="/contact/">{service.action}<ArrowUpRight className="size-4" aria-hidden="true" /></Link>
                </Button>
              </div>
              <picture className="block min-w-0 overflow-hidden rounded-[18px] border border-[var(--home-line)]">
                {image.src.endsWith('-1200.webp') && (
                  <source type="image/webp" srcSet={`${image.src.replace('-1200.webp', '-640.webp')} 640w, ${image.src} 1200w`} sizes={imageSizes} />
                )}
                <Image src={image.src} alt={image.alt} width={610} height={422} sizes={imageSizes} loading="eager" fetchPriority="high" className="aspect-[610/422] w-full object-contain" />
              </picture>
            </div>
          </div>
        </section>

        <section aria-labelledby="service-overview" className={`${styles.container} ${columns} py-12 lg:pt-[88px] lg:pb-[94px]`}>
          <h2 id="service-overview" className={layout.sectionTitle}>Tentang layanan</h2>
          <div className="min-w-0">
            <div className={row}>
              <div className="grid content-start gap-2">
                {overview.label && <p className={layout.eyebrow}>{overview.label}</p>}
                <h3 className={rowTitle}>{overview.title}</h3>
              </div>
              <div className="grid content-start gap-3 text-base leading-[1.7] text-[var(--home-muted)]">
                {overview.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
            {service.chapters.map(chapter => (
              <div key={chapter.title} className={row}>
                <div className="grid content-start gap-2">
                  {chapter.label && <p className={layout.eyebrow}>{chapter.label}</p>}
                  <h3 className={rowTitle}>{chapter.title}</h3>
                </div>
                <ul className="grid min-w-0 content-start gap-3 text-base leading-[1.7] text-[var(--home-muted)]">
                  {chapter.items.map(item => (
                    <li key={item.title ?? item.text} className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-3">
                      <Check className="mt-1.5 size-3.5 text-primary" aria-hidden="true" />
                      <div>
                        {item.title && <h4 className="font-medium text-[var(--home-heading)]">{item.title}</h4>}
                        <p>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="service-capabilities" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} ${columns} py-12 lg:pt-[60px] lg:pb-[62px]`}>
            <div className="grid content-start justify-items-start gap-[9px]">
              <h2 id="service-capabilities" className={layout.sectionTitle}>Kapabilitas utama</h2>
              <Link href="/services/" className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-lg text-[13px] font-semibold text-primary hover:underline">
                <ArrowLeft className="size-4" aria-hidden="true" /> Kembali ke Layanan
              </Link>
            </div>
            <div className="grid min-w-0 gap-8">
              {service.capabilities.map(group => (
                <div key={group.title}>
                  {group.label && <p className={layout.eyebrow}>{group.label}</p>}
                  <h3 className={`mt-2 mb-4 ${rowTitle}`}>{group.title}</h3>
                  <ul className="grid sm:grid-cols-2 sm:gap-x-8">
                    {group.items.map(item => (
                      <li key={item.title ?? item.text} className="grid grid-cols-[14px_minmax(0,1fr)] content-start gap-x-[11px] gap-y-1 border-t border-[var(--home-line)] py-3.5">
                        <Check className="mt-1 size-3.5 text-primary" aria-hidden="true" />
                        <h4 className="font-medium text-[var(--home-heading)]">{item.title}</h4>
                        <p className="col-start-2 text-sm text-[var(--home-muted)]">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="service-contact" className={`${styles.container} py-12 lg:pt-[72px] lg:pb-[74px]`}>
          <div data-contact-banner className="grid items-center gap-6 rounded-[20px] bg-[#102843] p-6 text-[#e0e9f5] sm:p-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:p-12">
            <div className="grid gap-3">
              <h2 id="service-contact" className={`${layout.sectionTitle} !text-white`}>{contact.title}</h2>
              <p className="max-w-[705px] text-base leading-[1.55]">{contact.text}</p>
            </div>
            <Button asChild variant="outline" className="min-h-11 min-w-11 justify-self-start rounded-[8px] whitespace-normal text-primary">
              <Link href="/contact/">{contact.action}<ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <HomeFooter description="Partner transformasi digital: IT consulting dan software development berbasis di Jakarta." />
    </div>
  );
}
