import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Instagram, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import styles from '@/components/home/home.module.css';

const email = 'mailto:sales@upsense.co.id';
const columns = [
  {
    title: 'Perusahaan',
    links: [
      ['Tentang Kami', '/about/'],
      ['Visi & Misi', '/#about-us'],
      ['Kontak', '/contact/'],
    ],
  },
  {
    title: 'Layanan',
    links: [
      ['Custom Software', '/services/layanan-customisasi-software-bisnis/'],
      ['Website Development', '/services/layanan-pengembangan-website/'],
      ['Mobile App Development', '/services/layanan-pembuatan-aplikasi-mobile/'],
    ],
  },
  {
    title: 'Jelajahi',
    links: [
      ['Studi Kasus', '/portfolio/'],
      ['Insights', '/blog/'],
    ],
  },
  {
    title: 'Kontak',
    links: [
      ['sales@upsense.co.id', email],
      ['+62 852 170000 41', 'tel:+6285217000041'],
      [
        'Wisma SMR, Jl. Yos Sudarso Kav. 89, RT.10/RW.11, Sunter Jaya, Kec. Tj. Priok, Jakarta Utara 14350',
        'https://www.google.com/maps/search/?api=1&query=Wisma+SMR+Jl.+Yos+Sudarso+Kav.+89+Jakarta+Utara',
      ],
    ],
  },
];

const channels = [
  { label: 'LinkedIn', href: 'https://id.linkedin.com/company/pt-upsense-teknologi-indonesia', icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/upsense.id/', icon: Instagram },
  { label: 'Email', href: email, icon: Mail },
];

export default function PortfolioFooter() {
  return (
    <footer className="border-t border-[var(--home-line)] pt-[49px] pb-7 text-[#49494d]">
      <div className={styles.container}>
        <div className="grid gap-8 lg:min-h-[256px] lg:grid-cols-[minmax(180px,21.92%)_minmax(0,1fr)] lg:gap-[clamp(28px,3.61vw,52px)]">
          <div className="grid content-start justify-items-start gap-3.5">
            <Link href="/" aria-label="UPSENSE — Beranda">
              <Image src="/home/logo.png" width={160} height={52} alt="" className="h-[52px] w-40 object-contain" />
            </Link>
            <p className="text-sm leading-[1.35] font-semibold text-zinc-950">PT UPSENSE Teknologi Indonesia</p>
            <p className="max-w-[270px] text-[13px] leading-[1.35] font-medium text-[#3f3f46]">
              Partner transformasi digital: IT consulting dan software development berbasis di Jakarta.
            </p>
            <div className="flex flex-wrap gap-2">
              {channels.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} className="grid size-11 place-items-center rounded bg-[#123f56] text-white hover:bg-primary lg:size-[31px]">
                  <Icon className="size-[15px]" aria-hidden="true" />
                </a>
              ))}
            </div>
            <Button asChild className="h-11 gap-1 rounded-[8px] px-[17px] text-xs font-semibold has-[>svg]:px-[17px]">
              <Link href="/contact/">Hubungi Kami <ArrowUpRight className="size-3" aria-hidden="true" /></Link>
            </Button>
          </div>
          <nav aria-label="Tautan footer" className="grid grid-cols-2 content-start gap-x-6 gap-y-5 lg:grid-cols-4">
            {columns.map(({ title, links }) => (
              <div key={title} className="min-w-0">
                <p className="text-[15px] leading-[1.4] font-semibold text-[var(--home-heading)]">{title}</p>
                <ul className="mt-[9px] space-y-1 text-sm leading-[1.45] font-medium lg:space-y-[9px]">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className={`${styles.touchLink} [overflow-wrap:anywhere] hover:text-primary hover:underline`}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-[30px] border-t border-[#e6e6e8] pt-[30px] text-center text-[13px] leading-[1.4] font-medium">
          © 2026 PT.UPSENSE Teknologi Indonesia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
