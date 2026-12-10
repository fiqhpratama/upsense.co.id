import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ContactBanner, HomeFooter, HomeHeader } from '@/components/home/chrome';
import { platforms } from '@/components/home/platforms';
import styles from '@/components/home/home.module.css';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services';
import { UPSENSE_META_KEYWORDS } from '@/lib/site-keywords';
import { buildServiceJsonLd, renderJsonLd } from '@/lib/structured-data';
import ServiceExplorer from './service-explorer';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
const url = 'https://upsense.co.id/services/';
const description = 'Layanan UPSENSE mencakup custom software, ERP, HRIS, aplikasi web dan mobile, integrasi sistem, serta otomasi proses bisnis.';

export const metadata: Metadata = {
  title: 'Layanan UPSENSE | Software & Transformasi Digital',
  description,
  keywords: UPSENSE_META_KEYWORDS,
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: { canonical: url },
  openGraph: {
    title: 'Layanan UPSENSE | IT Consulting, Custom Software & Digital Transformation',
    description,
    url,
    type: 'website',
  },
};

const steps = [
  ['Discovery Call', 'Pahami kebutuhan operasional dan tujuan bisnis.'],
  ['Perencanaan', 'Tentukan ruang lingkup dan rancangan sistem.'],
  ['Pengembangan', 'Bangun sistem dan tinjau progres berkala.'],
  ['Test & Revisi', 'Uji solusi bersama pengguna sebelum rilis.'],
  ['Peluncuran & Support', 'Dampingi tim saat rilis dan setelahnya.'],
];

const schema = {
  ...buildServiceJsonLd({ name: 'Pengembangan Software dan Transformasi Digital UPSENSE', description, url }),
  image: 'https://upsense.co.id/services/hero-1200.webp',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Layanan UPSENSE',
    itemListElement: [
      ...services.map(service => ({ title: service.title, description: service.description })),
      ...platforms.map(platform => ({ title: platform.title, description: platform.desc })),
    ].map(item => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: item.title, description: item.description },
    })),
  },
};

export default function ServicesPage() {
  return (
    <div className={`${jakarta.className} ${styles.home} [--color-brand-primary:#013e77] [--color-primary:#013e77]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={renderJsonLd(schema)} />
      <HomeHeader activeHref="/services/" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="services-title" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} grid items-center gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_43.43%] lg:gap-[clamp(30px,4.028vw,58px)] lg:pt-[68px] lg:pb-[70px]`}>
            <div className="grid justify-items-start gap-[19px]">
              <h1 id="services-title" className="text-[clamp(36px,5.2vw,54px)] leading-[1.1] tracking-[-0.0407em] lg:text-[clamp(38px,3.75vw,54px)]">
                Software yang mengikuti<br className="hidden xl:block" /> cara kerja tim Anda.
              </h1>
              <p className="max-w-[490px] text-base leading-[1.65] text-[var(--home-muted)]">
                Kami membantu perusahaan mengembangkan software khusus, mengotomasi alur kerja, dan menghubungkan sistem yang belum terintegrasi.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button asChild className="h-12 gap-1 rounded-[8px] text-[13px] font-semibold has-[>svg]:px-3.5">
                  <Link href="/contact/">Diskusikan Kebutuhan <ArrowUpRight className="size-3" aria-hidden="true" /></Link>
                </Button>
                <Button asChild variant="outline" className="h-12 rounded-[8px] border-primary/40 px-3.5 text-[13px] font-semibold text-zinc-950">
                  <a href="#jelajahi-layanan">Jelajahi Layanan</a>
                </Button>
              </div>
            </div>
            <picture className="block w-full">
              <source
                type="image/webp"
                srcSet="/services/hero-640.webp 640w, /services/hero-1200.webp 1200w"
                sizes="(min-width: 1440px) 535px, (min-width: 1024px) 37vw, 86vw"
              />
              <Image
                src="/services/hero-1200.webp"
                alt="Ilustrasi daftar layanan UPSENSE untuk pengembangan software, otomasi, website, dan ERP"
                width={535}
                height={368}
                loading="eager"
                fetchPriority="high"
                className="aspect-[535/368] w-full object-contain"
              />
            </picture>
          </div>
        </section>

        <ServiceExplorer />

        <section aria-labelledby="platforms-title" className={`${styles.container} py-12 lg:pt-[62px] lg:pb-[76px]`}>
          <h2 id="platforms-title" className="!text-[clamp(32px,4vw,42px)] !tracking-[-1.4px]">Platform untuk operasional inti</h2>
          <p className="mt-2">ERP, pelatihan karyawan, dan pengelolaan SDM.</p>
          <ul className="-mx-1 mt-[29px] grid auto-cols-[min(86%,391px)] grid-flow-col snap-x snap-mandatory gap-[30px] overflow-x-auto overscroll-x-contain scroll-px-1 p-1 lg:grid-flow-row lg:grid-cols-3 lg:overflow-visible">
            {platforms.map(platform => (
              <li key={platform.title} className="min-w-0 snap-start">
                <article className="flex h-full flex-col gap-[13px]">
                  <Image
                    src={platform.homeImage}
                    alt=""
                    width={391}
                    height={192}
                    className="aspect-[391/192] w-full rounded-xl object-contain lg:h-[192px]"
                  />
                  <h3 className="border-t border-[var(--home-line)] pt-[13px] !text-[23px] !leading-[1.5] !tracking-[-0.3px]">{platform.title}</h3>
                  <p>{platform.desc}</p>
                  <Link href={platform.href} className={`${styles.touchLink} relative mt-auto inline-flex w-fit items-center gap-1 text-[13px] font-medium text-zinc-950 hover:text-primary hover:underline`}>
                    Pelajari platform<span className="sr-only"> {platform.title}</span>
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="process-title" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} py-12 lg:py-[62px]`}>
            <h2 id="process-title" className="!text-[clamp(32px,4vw,42px)] !tracking-[-1.4px]">Dari discovery hingga rilis</h2>
            <ol className="mt-[29px] grid gap-[22px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {steps.map(([title, text], index) => (
                <li key={title} className="grid content-start gap-[11px] border-t border-[var(--home-line)] py-[18px]">
                  <span className="text-[17px] leading-[1.5] font-medium tracking-[0.4px] text-primary" aria-hidden="true">0{index + 1}</span>
                  <div>
                    <h3 className="!text-[17px] !leading-[1.5]">{title}</h3>
                    <p className="mt-[5px]">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ContactBanner
          eyebrow="Mulai dari Discovery Call"
          description="Hubungi tim sales kami untuk konsultasi dan diskusi proyek. Siap membangun sistem yang siap berkembang bersama bisnis Anda."
          spacing="py-12 lg:pt-[69px] lg:pb-[70px]"
        />
      </main>
      <HomeFooter description="Partner transformasi digital: IT consulting dan software development berbasis di Jakarta." />
    </div>
  );
}
