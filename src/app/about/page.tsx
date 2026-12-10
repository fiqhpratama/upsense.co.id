import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ContactBanner, HomeFooter, HomeHeader } from '@/components/home/chrome';
import styles from '@/components/home/home.module.css';
import AboutSection from '@/components/sections/about';
import { UPSENSE_META_KEYWORDS } from '@/lib/site-keywords';
import { renderJsonLd } from '@/lib/structured-data';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
const url = 'https://upsense.co.id/about/';
const description = 'Kenali UPSENSE, partner teknologi Jakarta untuk custom software, otomatisasi proses, dan sistem digital perusahaan.';

export const metadata: Metadata = {
  title: 'Tentang UPSENSE | Partner Teknologi Jakarta',
  description,
  keywords: UPSENSE_META_KEYWORDS,
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: { canonical: url },
  openGraph: {
    title: 'Tentang UPSENSE | Konsultan Teknologi & Software House Jakarta',
    description,
    url,
    type: 'website',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'Tentang UPSENSE',
  url,
  description,
  mainEntity: {
    '@type': 'Organization',
    '@id': 'https://upsense.co.id/#organization',
    name: 'PT UPSENSE Teknologi Indonesia',
    alternateName: 'UPSENSE',
    url: 'https://upsense.co.id/',
  },
};

export default function AboutPage() {
  return (
    <div className={`${jakarta.className} ${styles.home} [--color-brand-primary:#013e77] [--color-primary:#013e77] [&>footer>div>p]:mt-7 [&>footer>div>p]:pt-7`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={renderJsonLd(schema)} />
      <HomeHeader activeHref="/about/" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="about-title" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} grid gap-[19px] py-12 lg:pt-[68px] lg:pb-[69px]`}>
            <p className={`${styles.eyebrow} !tracking-[1.2px]`}>03 / TENTANG KAMI</p>
            <div className="grid gap-[19px] lg:grid-cols-[minmax(0,1fr)_29.71%] lg:items-end lg:gap-[clamp(32px,4.72vw,68px)]">
              <h1 id="about-title" className="text-[clamp(36px,6vw,55px)] leading-[1.08] tracking-[-0.0485em] lg:text-[clamp(45px,4.5834vw,66px)]">
                Mitra transformasi digital bagi bisnis di Jakarta
              </h1>
              <p className="max-w-[560px] text-base leading-[1.65] text-[var(--home-muted)]">
                PT UPSENSE Teknologi Indonesia mendampingi perusahaan di Jakarta dan Jabodetabek dalam merancang, membangun, dan merawat sistem yang sesuai dengan proses kerja mereka.
              </p>
            </div>
          </div>
        </section>
        <AboutSection />
        <ContactBanner
          eyebrow="Mulai dari Discovery Call"
          description="Hubungi tim sales kami untuk konsultasi dan diskusi proyek. Siap membangun sistem yang siap berkembang bersama bisnis Anda."
        />
      </main>
      <HomeFooter description="Partner transformasi digital: IT consulting dan software development berbasis di Jakarta." />
    </div>
  );
}
