import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Mail, Menu, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { officeAddress, officeMapsUrl } from '@/lib/office-location';
import styles from './home.module.css';

const navigation = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan', href: '/services/' },
  { label: 'Studi Kasus', href: '/portfolio/' },
  { label: 'Tentang Kami', href: '/about/' },
  { label: 'Insights', href: '/blog/' },
  { label: 'Kontak', href: '/contact/' },
];

const salesWhatsApp = 'https://api.whatsapp.com/send?phone=6285217000041';
const directory = [
  {
    title: 'Tentang',
    links: [
      { label: 'Tentang Kami', href: '/about/' },
      { label: 'Visi & Misi', href: '/#about-us' },
      { label: 'Hubungi Kami', href: '/contact/' },
    ],
  },
  {
    title: 'Layanan',
    links: [
      { label: 'Custom Software', href: '/services/layanan-customisasi-software-bisnis/' },
      { label: 'Website Development', href: '/services/layanan-pengembangan-website/' },
      { label: 'Mobile App Development', href: '/services/layanan-pembuatan-aplikasi-mobile/' },
    ],
  },
  {
    title: 'Lokasi',
    links: [{ label: 'Lihat di Google Maps', href: officeMapsUrl }],
  },
];

const discoveryButton = (
  <Button asChild className="h-12 gap-1 rounded-[8px] px-3.5 text-[13px] font-semibold has-[>svg]:px-3.5">
    <Link href="/contact/">
      Jadwalkan Discovery Call <ArrowUpRight className="size-3" aria-hidden="true" />
    </Link>
  </Button>
);

export function HomeHeader({ activeHref = '/' }: { activeHref?: string } = {}) {
  const links = navigation.map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={href === activeHref ? 'page' : undefined}
      className="inline-flex min-h-11 min-w-11 items-center border-b-2 border-transparent py-1 hover:text-primary aria-[current=page]:border-primary lg:min-h-[38px]"
    >
      {label}
    </Link>
  ));

  return (
    <header className="border-b border-[var(--home-line)] bg-white">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-white focus:p-3">
        Lewati ke konten utama
      </a>
      <div className={`${styles.container} relative flex min-h-[68px] flex-wrap items-center justify-between gap-x-4 lg:min-h-[81px] lg:flex-nowrap`}>
        <Link href="/" aria-label="UPSENSE — Beranda" className={`${styles.touchLink} my-3 w-fit lg:my-0`}>
          <Image src="/home/logo.png" width={121} height={39} alt="" className="h-[39px] w-[121px] object-contain" />
        </Link>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-x-4 text-sm font-medium text-zinc-950 lg:flex xl:gap-x-7">
          {links}
        </nav>
        <div className="hidden lg:block">{discoveryButton}</div>
        <details className="w-full lg:hidden">
          <summary className="absolute top-3 right-0 flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-[8px] border border-[var(--home-line)] px-3 text-sm text-primary [&::-webkit-details-marker]:hidden">
            <Menu className="size-4" aria-hidden="true" /> Menu
          </summary>
          <nav aria-label="Navigasi utama" className="grid justify-items-start gap-1 border-t border-[var(--home-line)] py-4 text-sm font-medium">
            {links}
            <div className="mt-2">{discoveryButton}</div>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function ContactBanner({
  eyebrow,
  description = 'Diskusikan kebutuhan software dan operasional bisnis Anda dengan tim kami.',
  spacing = 'py-12 lg:pt-[65px] lg:pb-[68px]',
}: { eyebrow?: string; description?: string; spacing?: string } = {}) {
  const salesLink = 'flex min-h-11 w-fit max-w-full items-center gap-2.5 rounded-md py-1 text-base leading-snug font-medium text-white underline-offset-4 [overflow-wrap:anywhere] hover:underline focus-visible:underline sm:text-[18px]';
  const salesIcon = 'grid size-8 shrink-0 place-items-center rounded-md bg-white/10 text-[#c2d3e7]';
  return (
    <section id="contact" aria-labelledby="contact-title" className={`${styles.container} ${spacing}`}>
      <div data-contact-banner className="grid items-center gap-7 rounded-[20px] bg-[#102843] px-6 py-8 text-[#E0E9F5] sm:px-9 lg:grid-cols-[minmax(0,1fr)_minmax(265px,345px)] lg:gap-16 lg:px-[54px] lg:py-[43px]">
        <div className="grid justify-items-start gap-3">
          {eyebrow && <p className={`${styles.eyebrow} !tracking-[1.35px] !text-[#C2D3E7]`}>{eyebrow}</p>}
          <h2 id="contact-title" className="!text-white lg:!text-[46px] lg:!leading-[1.13]">Mari Terhubung</h2>
          <p>{description}</p>
          <Button asChild variant="outline" className="h-12 gap-1 rounded-[8px] border-white px-3.5 text-[13px] font-semibold text-primary has-[>svg]:px-3.5">
            <a href={salesWhatsApp}>
              Chat melalui WhatsApp <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </Button>
        </div>
        <address className="grid min-w-0 gap-4 border-t border-white/20 pt-5 not-italic lg:border-t-0 lg:border-l lg:py-[3px] lg:pl-[30px]">
          <div className="grid gap-1">
            <p className={`${styles.eyebrow} mb-1 !text-[#C2D3E7]`}>Contact Sales</p>
            <a href={salesWhatsApp} aria-label="WhatsApp Sales +62 852 170000 41" className={salesLink}>
              <span className={salesIcon}><MessageCircle className="size-4" aria-hidden="true" /></span>
              <span className="min-w-0">+62 852 170000 41</span>
            </a>
            <a href="mailto:sales@upsense.co.id" className={salesLink}>
              <span className={salesIcon}><Mail className="size-4" aria-hidden="true" /></span>
              <span className="min-w-0">sales@upsense.co.id</span>
            </a>
          </div>
          <div className="grid gap-2 border-t border-white/15 pt-4">
            <p className={`${styles.eyebrow} !text-[#C2D3E7]`}>Kantor Perwakilan Kami</p>
            <p data-office-address className="text-sm leading-relaxed text-[#e0e9f5]">{officeAddress}</p>
          </div>
        </address>
      </div>
    </section>
  );
}

export function HomeFooter({ description }: { description?: string } = {}) {
  return (
    <footer className="border-t border-[var(--home-line)] pt-[43px] pb-7 text-[var(--home-muted)]">
      <div className={styles.container}>
        <div className="grid gap-7 lg:grid-cols-[26.46%_1fr] lg:gap-19.5">
          <div className="grid content-start justify-items-start gap-[9px] text-[13px] tracking-[0.25px]">
            <Link href="/" aria-label="UPSENSE — Beranda" className={styles.touchLink}>
              <Image src="/home/logo.png" width={105} height={34} alt="" className="h-[34px] w-[105px] object-contain" />
            </Link>
            <p className={description ? 'font-medium tracking-normal' : undefined}>PT UPSENSE Teknologi Indonesia</p>
            {description && <p className="leading-[1.5] tracking-normal">{description}</p>}
          </div>
          <nav aria-label="Tautan footer" className="grid gap-6 text-[13px] sm:grid-cols-3 sm:gap-9">
            {directory.map(({ title, links }) => (
              <div key={title}>
                <p className={styles.eyebrow}>{title}</p>
                <ul className="mt-[7px] space-y-1 lg:space-y-[7px]">
                  {links.map(({ label, href }) => (
                    <li key={label}><Link href={href} className={`${styles.touchLink} hover:text-primary hover:underline`}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className={`${description ? 'mt-[25px] pt-[25px]' : 'mt-7 pt-7'} border-t border-[var(--home-line)] text-[11px]`}>
          © 2026 PT.UPSENSE Teknologi Indonesia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
