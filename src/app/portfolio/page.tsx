import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ArrowUpRight } from 'lucide-react';
import { HomeHeader } from '@/components/home/chrome';
import styles from '@/components/home/home.module.css';
import PortfolioSection from '@/components/sections/portfolio';
import { Button } from '@/components/ui/button';
import { SITE_TITLES } from '@/lib/site-titles';
import { renderJsonLd } from '@/lib/structured-data';
import PortfolioFooter from './portfolio-footer';
import layout from './portfolio.module.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
const url = 'https://upsense.co.id/portfolio/';

export const revalidate = 60;

export const metadata: Metadata = {
  title: SITE_TITLES.seo.portfolio,
  description: 'Portfolio UPSENSE untuk custom software, ERP, HRIS, warehouse system, budgeting, e-commerce, dan digital solutions perusahaan.',
  alternates: { canonical: url },
  openGraph: {
    title: SITE_TITLES.seo.portfolio,
    description: 'Lihat portfolio solusi digital dan sistem enterprise yang dibangun oleh UPSENSE.',
    url,
    type: 'website',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Portfolio Custom Software, ERP & HRIS UPSENSE',
  description: 'Kumpulan solusi custom software, ERP, HRIS, warehouse, budgeting, e-commerce, dan sistem digital perusahaan dari UPSENSE.',
  url,
  about: { '@type': 'Organization', '@id': 'https://upsense.co.id/#organization' },
};

export default function PortfolioPage() {
  return (
    <div className={`${jakarta.className} ${styles.home} ${layout.page} [--color-brand-primary:#013e77] [--color-primary:#013e77]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={renderJsonLd(schema)} />
      <HomeHeader activeHref="/portfolio/" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="portfolio-title" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} grid justify-items-center gap-[22px] py-12 text-center lg:min-h-[438px] lg:content-center lg:pt-8 lg:pb-11`}>
            <p className="text-[11px] leading-[1.35] font-semibold tracking-[1.45px] text-primary">UPSENSE / PORTOFOLIO</p>
            <h1 id="portfolio-title" className="text-[clamp(44px,6vw,76px)] leading-[1.08] tracking-[-0.05em]">Studi kasus</h1>
            <p className="max-w-[650px] text-base leading-[1.65] text-[var(--home-muted)] sm:text-lg">
              Lihat bagaimana perusahaan menggunakan software untuk mengelola produksi, persediaan, dan proses bisnis sehari-hari.
            </p>
            <Button asChild className="h-[50px] rounded-[8px] px-6 text-sm font-semibold">
              <a href="#portofolio">Jelajahi Proyek</a>
            </Button>
          </div>
        </section>

        <PortfolioSection />

        <section id="contact" aria-labelledby="contact-title" className={`${styles.container} py-12 lg:pt-[82px] lg:pb-[74px]`}>
          <div data-contact-banner className="grid justify-items-center gap-[18px] rounded-[20px] bg-[#102843] px-5 py-10 text-center text-[#e0e9f5] sm:px-10 lg:min-h-[322px] lg:content-center lg:px-[88px] lg:py-[47px]">
            <p className="text-[11px] leading-[1.35] font-semibold tracking-[1.45px] text-[#c2d3e7]">MULAI DARI DISCOVERY CALL</p>
            <h2 id="contact-title" className="!text-[clamp(32px,4vw,46px)] !leading-[1.12] !tracking-[-1.5px] !text-white">Mari Terhubung</h2>
            <p className="max-w-[740px] text-base leading-[1.6]">
              Hubungi tim sales kami untuk konsultasi dan diskusi proyek. Siap membangun sistem yang siap berkembang bersama bisnis Anda.
            </p>
            <Button asChild variant="outline" className="h-[50px] gap-1 rounded-[8px] border-white px-6 text-sm font-semibold text-primary has-[>svg]:px-6">
              <a href="https://api.whatsapp.com/send?phone=6285217000041">
                Chat melalui WhatsApp <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  );
}
