import { Boxes, Check, Globe, Layers, ShieldCheck, Smartphone, Target, Workflow } from 'lucide-react';
import { services } from '@/data/services';
import Platforms from './platforms';
import ServiceLink from './service-link';
import styles from './home.module.css';

type Card = { icon: typeof Layers; tag?: string; description?: string; href?: string };

const cards: Partial<Record<string, Card>> = {
  'Custom Software Development': { icon: Layers, tag: 'Layanan Unggulan', description: 'Solusi software yang direncanakan sesuai alur kerja dan kebutuhan spesifik perusahaan Anda.', href: '/services/layanan-customisasi-software-bisnis/' },
  'Workflow & Automation': { icon: Workflow },
  'Website Development': { icon: Globe, description: 'Membangun website scalable berperforma tinggi dengan struktur modern dan user journey yang berorientasi pada konversi.', href: '/services/layanan-pengembangan-website/' },
  'ERP Customization': { icon: Boxes, description: 'Menyesuaikan modul ERP dengan alur kerja bisnis untuk kontrol, akurasi, dan kelancaran operasional yang lebih baik.' },
  'Mobile App Development': { icon: Smartphone, href: '/services/layanan-pembuatan-aplikasi-mobile/' },
  'MVP Development': { icon: Target, description: 'Memastikan ide produk yang unggul dan tangguh untuk memvalidasi kebutuhan pasar serta mempercepat iterasi produk.' },
  'Maintenance & Support': { icon: ShieldCheck },
};

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={`${styles.container} py-12 lg:pt-[70px] lg:pb-[76px]`}>
      <h2 id="services-title">Layanan</h2>
      <p className="mt-2.5 max-w-[620px]">
        Kami membangun custom software, mengotomasi alur kerja, dan menghubungkan sistem agar operasional lebih cepat, rapi, dan efisien.
      </p>
      <div className="mt-[29px] grid gap-x-3 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const { icon: Icon, tag, description, href } = cards[service.title] ?? { icon: Layers };
          const featured = Boolean(tag);
          return (
            <article
              key={service.title}
              className={featured
                ? 'grid items-center gap-5 rounded-2xl border border-primary/40 bg-[var(--home-tint)] p-5 sm:col-span-full md:grid-cols-2 md:gap-[30px] lg:min-h-[248px] lg:p-7'
                : 'flex flex-col gap-[11px] border-t border-[var(--home-line)] pt-[19px] pb-3 sm:row-span-3 sm:grid sm:grid-rows-subgrid lg:min-h-[384px] [&>a]:mt-auto'}
            >
              <div className={`grid content-start gap-[11px] ${featured ? 'lg:gap-2.5' : ''}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-[37px] shrink-0 place-items-center rounded-[8px] bg-[#EAF1F8] text-primary">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className={styles.eyebrow}>{tag ?? service.category}</span>
                </div>
                <h3 className={featured ? 'md:!text-[26px]' : undefined}>{service.title}</h3>
                <p className="text-sm leading-[22px]">{description ?? service.description}</p>
                {featured && <ServiceLink href={href ?? service.href ?? '/services/'} title={service.title} />}
              </div>
              <ul className={`grid content-start gap-1.5 text-sm leading-[22px] text-zinc-950 ${featured ? 'md:border-l md:border-[var(--home-line)] md:pl-6' : ''}`}>
                {service.capabilities.map((capability) => (
                  <li key={capability} className="flex items-center gap-2">
                    <Check className="size-[15px] shrink-0 text-primary" aria-hidden="true" />
                    {capability}
                  </li>
                ))}
              </ul>
              {!featured && <ServiceLink href={href ?? service.href ?? '/services/'} title={service.title} />}
            </article>
          );
        })}
      </div>
      <Platforms />
    </section>
  );
}
