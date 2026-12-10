import Image from 'next/image';
import { Check } from 'lucide-react';
import ServiceLink from './service-link';
import styles from './home.module.css';

export const platforms = [
  {
    title: 'Odoo ERP Customization',
    desc: 'Modul Odoo ERP yang dikonfigurasi sesuai alur kerja bisnis untuk kontrol keuangan dan visibilitas gudang yang lebih baik.',
    features: ['Sistem Akuntansi & Keuangan', 'Manajemen Inventaris & Gudang'],
    href: '/services/odoo-erp-customization/',
    homeImage: '/home/odoo.webp',
    image: 'https://pcplygnyylkmyyrvrbxu.supabase.co/storage/v1/object/public/upsense/banner_odoo.png',
  },
  {
    title: 'Learning Management System',
    desc: 'Platform pembelajaran terstruktur untuk mengelola program pelatihan, kompetensi karyawan, penilaian, dan visibilitas progres.',
    features: ['Jalur belajar & penilaian', 'Data pelatihan terpusat'],
    href: '/services/learning-management-system/',
    homeImage: '/home/lms.webp',
    image: 'https://pcplygnyylkmyyrvrbxu.supabase.co/storage/v1/object/public/upsense/banner_lms.png',
  },
  {
    title: 'Core HRIS & Mobile Attendance',
    desc: 'Fondasi HR terintegrasi untuk data karyawan, kehadiran, persetujuan, dan operasional tenaga kerja lintas lokasi.',
    features: ['Manajemen siklus hidup karyawan', 'Absensi & persetujuan mobile'],
    href: '/services/core-hris-mobile-attendance/',
    homeImage: '/home/hris.webp',
    image: 'https://pcplygnyylkmyyrvrbxu.supabase.co/storage/v1/object/public/upsense/banner_hris.png',
  },
];

export default function Platforms() {
  return (
    <section aria-labelledby="platforms-title" className="mt-[29px] pt-[34px]">
      <div className="grid gap-2">
        <p className={styles.eyebrow}>Enterprise Platforms</p>
        <h2 id="platforms-title">Layanan Lainnya</h2>
        <p className="max-w-[650px]">
          Platform software andal untuk governance, kepatuhan operasional, dan pertumbuhan enterprise yang berkelanjutan.
        </p>
      </div>
      <div className="mt-6 grid gap-6">
        {platforms.map((platform) => (
          <article key={platform.title} className="grid items-center gap-4 border-t border-[var(--home-line)] pt-[17px] pb-[13px] md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-[25px]">
            <Image
              src={platform.homeImage}
              alt=""
              width={340}
              height={185}
              className="aspect-[340/185] w-full rounded-xl object-cover md:max-h-[185px]"
            />
            <div className="grid content-center gap-2 lg:min-h-[190px]">
              <h3 className="!text-[23px]">{platform.title}</h3>
              <p>{platform.desc}</p>
              <ul className="grid gap-1 text-sm leading-[22px] text-zinc-950">
                {platform.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="size-[15px] shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <ServiceLink href={platform.href} title={platform.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
