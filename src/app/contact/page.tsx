import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { ContactBanner, HomeFooter, HomeHeader } from '@/components/home/chrome';
import styles from '@/components/home/home.module.css';
import { UPSENSE_META_KEYWORDS } from '@/lib/site-keywords';
import { SITE_TITLES } from '@/lib/site-titles';
import { renderJsonLd } from '@/lib/structured-data';
import ContactForm from './contact-form';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
const url = 'https://upsense.co.id/contact/';
const description = 'Hubungi UPSENSE untuk konsultasi custom software, ERP, HRIS, aplikasi web dan mobile, serta transformasi digital perusahaan.';
const whatsappUrl = 'https://api.whatsapp.com/send?phone=6285217000041';
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Wisma+SMR+Jl.+Yos+Sudarso+Kav.+89+Jakarta+Utara';
const address = 'Wisma SMR, Jl. Yos Sudarso Kav. 89, Sunter Jaya, Tanjung Priok, Jakarta Utara 14350';

export const metadata: Metadata = {
  title: SITE_TITLES.seo.contact,
  description,
  keywords: UPSENSE_META_KEYWORDS,
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: { canonical: url },
  openGraph: { title: SITE_TITLES.seo.contact, description, url, type: 'website' },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url,
  mainEntity: {
    '@type': 'LocalBusiness',
    '@id': 'https://upsense.co.id/#localbusiness',
    name: 'UPSENSE',
    description,
    image: 'https://upsense.co.id/home/logo.png',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Wisma SMR, Jl. Yos Sudarso Lt 9, Unit 904, RT.10/RW.11, Sunter Jaya, Kec. Tj. Priok',
      addressLocality: 'Kota Jakarta Utara',
      addressRegion: 'DKI Jakarta',
      postalCode: '14350',
      addressCountry: 'ID',
    },
    telephone: '+62-852-1700-0041',
    email: 'sales@upsense.co.id',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '20:00',
    },
    url: 'https://upsense.co.id/',
  },
};

const actionClass = 'inline-flex min-h-11 w-fit items-center gap-1.5 rounded-sm text-[13px] font-semibold text-primary hover:underline';

export default function ContactPage() {
  return (
    <div className={`${jakarta.className} ${styles.home} [--color-brand-primary:#013e77] [--color-primary:#013e77] [&>footer>div>p]:mt-7 [&>footer>div>p]:pt-7`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={renderJsonLd(schema)} />
      <HomeHeader activeHref="/contact/" />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="contact-page-title" className="bg-[var(--home-tint)]">
          <div className={`${styles.container} grid gap-[19px] py-12 lg:pt-[67px] lg:pb-[65px]`}>
            <p className={`${styles.eyebrow} !tracking-[1.2px]`}>05 / KONTAK</p>
            <div className="grid gap-[19px] lg:grid-cols-[minmax(0,1fr)_29.71%] lg:items-end lg:gap-[clamp(32px,4.72vw,68px)]">
              <h1 id="contact-page-title" className="text-[clamp(36px,6vw,55px)] leading-[1.08] tracking-[-0.0478em] text-balance lg:text-[clamp(45px,4.653vw,67px)]">
                Mari Bangun<br className="hidden lg:block" />{' '}Solusi Anda
              </h1>
              <p className="max-w-[560px] text-base leading-[1.65] text-[var(--home-muted)]">
                Siap mendiskusikan kebutuhan digital bisnis Anda? Ceritakan proses yang ingin Anda perbaiki atau produk yang ingin Anda bangun.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="consultation-title" className={`${styles.container} grid items-start gap-9 py-12 lg:grid-cols-[minmax(0,1fr)_30.28%] lg:gap-[clamp(32px,5.35vw,77px)] lg:pt-[67px] lg:pb-[66px]`}>
          <div className="grid min-w-0 gap-5">
            <h2 id="consultation-title" className="!text-[clamp(28px,4vw,38px)] !tracking-[-0.9px]">
              Konsultasikan Kebutuhan Anda
            </h2>
            <ContactForm whatsappUrl={whatsappUrl} />
          </div>

          <aside aria-labelledby="sales-title" className="grid gap-[23px] rounded-[16px] bg-[var(--home-tint)] px-6 pt-7 pb-[29px] sm:px-7">
            <div className="grid gap-[9px]">
              <h2 id="sales-title" className={`${styles.eyebrow} !text-[10px] !leading-[1.5] !tracking-[1.2px] !text-primary`}>
                Hubungi Sales
              </h2>
              <p className="text-[26px] leading-[29px] font-medium tracking-[-0.7px] text-[var(--home-heading)]">
                +62 852 170000 41
              </p>
              <a href={whatsappUrl} className={actionClass}>
                Chat melalui WhatsApp <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-2.5 border-t border-[var(--home-line)] pt-[21px]">
              <MapPin className="size-5 text-primary" aria-hidden="true" />
              <h3 className="!text-[27px] !leading-[1.16] !tracking-[-0.9px]">Kunjungi Kantor Kami</h3>
              <address className="text-[15px] leading-[1.6] text-[var(--home-muted)] not-italic">{address}</address>
              <a href={mapsUrl} className={actionClass}>
                Lihat di Google Maps <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </section>

        <ContactBanner
          eyebrow="Mulai dari Discovery Call"
          description="Hubungi tim sales kami untuk konsultasi dan diskusi proyek. Siap membangun sistem yang siap berkembang bersama bisnis Anda."
          spacing="pb-12 lg:pt-[3px] lg:pb-[68px]"
        />
      </main>
      <HomeFooter description="Partner transformasi digital: IT consulting dan software development berbasis di Jakarta." />
    </div>
  );
}
