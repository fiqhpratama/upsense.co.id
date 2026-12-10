import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCmsCaseStudies } from '@/lib/cms-content';
import styles from './home.module.css';

const projects = [
  {
    title: 'Pemanfaatan Document Management System (DMS) untuk Business Compliance',
    image: '/home/dms.jpg',
    slug: 'pemanfaatan-document-management-system-dms-untuk-business-compliance',
  },
  {
    title: 'Implementasi E-Budgeting untuk Optimasi Budgeting Operasional Marketing PT Tunggal Idaman Abdi',
    image: '/home/budget.jpg',
    slug: 'implementasi-e-budgeting-untuk-optimasi-budgeting-operasional-marketing-pt-tunggal-idaman-abdi',
  },
  {
    title: 'Software Bill of Material: Solusi Digitalisasi Produksi & Inventory TOSTEM Indonesia',
    image: '/home/factory.jpg',
    href: '/post/software-bill-of-material-aluminium-industry/',
  },
];

export default async function CaseStudies() {
  const published = await getCmsCaseStudies().catch(() => null);

  return (
    <section aria-labelledby="case-studies-title" className={`${styles.container} py-12 lg:pt-[68px] lg:pb-[66px]`}>
      <h2 id="case-studies-title">Studi Kasus</h2>
      <ul className="-mx-1 mt-6 grid auto-cols-[min(86%,374px)] grid-flow-col snap-x snap-mandatory gap-[25px] overflow-x-auto overscroll-x-contain scroll-px-1 p-1 lg:grid-flow-row lg:grid-cols-[1.16fr_1fr_1fr] lg:overflow-visible">
        {projects.map(({ title, image, slug, href }) => {
          const article = published?.find((item) => item.slug === slug || item.title === title);
          const destination = href ?? (article ? `/post/${article.slug}/` : '/post/');
          return (
            <li key={title} className="min-w-0 snap-start">
              <article className="grid gap-3.5">
                <Image src={image} alt="" width={434} height={218} className="h-[218px] w-full rounded-xl object-cover" />
                <div className="grid content-start gap-2.5 lg:min-h-[113px]">
                  <p className={styles.eyebrow}>Business Solution</p>
                  <h3 className="!text-[22px]">{title}</h3>
                </div>
                <Button asChild variant="outline" className={`${styles.outlineAction} relative h-11 w-[167px] gap-2.5 rounded-[8px] text-[13px] font-semibold`}>
                  <Link href={destination}>
                    Baca Studi Kasus<span className="sr-only">{destination === '/post/' ? ' di daftar studi kasus' : ` ${title}`}</span>
                    <ArrowUpRight className="size-[15px]" aria-hidden="true" />
                  </Link>
                </Button>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
