import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getAllPortfolios } from '@/lib/portfolio-content';
import { getCmsCaseStudies } from '@/lib/cms-content';
import { Button } from '@/components/ui/button';
import styles from '@/components/home/home.module.css';

const featuredSlug = 'bill-of-materials-manufaktur';

const previews = {
  'estimator-jendela-pintu-aluminium': [0, 'Menghitung estimasi kebutuhan untuk proyek pintu dan jendela aluminium.'],
  [featuredSlug]: [1, 'Menghubungkan struktur komponen produksi TOSTEM dengan pengadaan dan kontrol persediaan.'],
  'tunggal-idaman-abdi-inventory-inbound': [2, 'Mencatat penerimaan barang dan membantu tim memantau stok gudang.'],
  'tostem-elevation-sales-distributor-order': [3, 'Memusatkan pemesanan distributor dalam sistem berbasis web.'],
  'sistem-anggaran-pengeluaran': [4, 'Mengelola pengajuan pengeluaran dan memantau penggunaan anggaran.'],
  'awl-syirkah-and-gold-sell': [5, 'Mendukung transaksi penjualan emas melalui platform digital AWL.'],
  'point-of-sales-inventory-system': [6, 'Mencatat transaksi penjualan dan memperbarui data persediaan.'],
  'website-company-profil-e-catalogue': [7, 'Menampilkan profil perusahaan dan katalog produk dalam satu situs.'],
} satisfies Record<string, [number, string]>;

const readings = [
  {
    slug: 'pemanfaatan-document-management-system-dms-untuk-business-compliance',
    title: 'Pemanfaatan Document Management System (DMS) untuk Business Compliance',
    image: '/home/dms.jpg',
  },
  {
    slug: 'implementasi-e-budgeting-untuk-optimasi-budgeting-operasional-marketing-pt-tunggal-idaman-abdi',
    title: 'Implementasi E-Budgeting untuk Optimasi Budgeting Operasional Marketing PT Tunggal Idaman Abdi',
    image: '/home/budget.jpg',
  },
];

export default async function PortfolioSection() {
  const projects = getAllPortfolios().map(project => {
    const preview = previews[project.slug as keyof typeof previews];
    return {
      href: `/portfolio/${project.slug}/`,
      slug: project.slug,
      title: project.cardTitle ?? project.title,
      summary: preview?.[1] ?? project.overview[0],
      image: preview ? `/portfolio/portfolio-preview-${preview[0]}.webp` : project.thumbnail,
    };
  });
  const featured = projects.find(project => project.slug === featuredSlug);
  const published = await getCmsCaseStudies().catch(() => null);
  const cards = [
    ...projects.filter(project => project !== featured).map(project => ({ ...project, reading: false })),
    ...readings.map(reading => {
      const article = published?.find(item => item.slug === reading.slug || item.title === reading.title);
      return { ...reading, reading: true, summary: undefined, href: article ? `/post/${article.slug}/` : '/post/' };
    }),
  ];

  return (
    <section id="portofolio" aria-labelledby="projects-title" className={`${styles.container} grid gap-12 pt-12 lg:gap-[82px] lg:pt-[84px]`}>
      {featured && (
        <article className="grid items-center gap-7 lg:grid-cols-[33.12%_minmax(0,1fr)] lg:gap-[clamp(36px,4.86vw,70px)]">
          <div className="grid justify-items-start gap-[19px]">
            <p className="text-[11px] leading-[1.36] font-semibold tracking-[1.45px] text-primary">PROYEK UNGGULAN</p>
            <h2 className="!text-[clamp(32px,4vw,45px)] !leading-[1.13] !tracking-[-1.65px]">{featured.title}</h2>
            <p className="text-lg leading-[1.55] text-[var(--home-muted)]">{featured.summary}</p>
            <Button asChild className="h-[50px] gap-1 rounded-[8px] px-6 text-sm font-semibold has-[>svg]:px-6">
              <Link href={featured.href}>Lihat Studi Kasus <ArrowUpRight className="size-3.5" aria-hidden="true" /></Link>
            </Button>
          </div>
          {featured.image && (
            <Image
              src={featured.image}
              alt="Tampilan sistem Bill of Materials TOSTEM"
              width={754}
              height={470}
              className="aspect-[754/470] w-full rounded-[18px] border border-[var(--home-line)] object-cover"
            />
          )}
        </article>
      )}
      <div id="portfolio">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--home-line)] pt-[22px]">
          <h2 id="projects-title" className="!text-[clamp(28px,4vw,34px)] !tracking-[-1.1px]">Proyek dan Insights</h2>
          <p className="text-[10px] leading-[1.36] font-medium tracking-[1.35px] text-[var(--home-muted)]">
            {String(projects.length).padStart(2, '0')} PROYEK&nbsp; / &nbsp;{String(readings.length).padStart(2, '0')} INSIGHTS
          </p>
        </div>
        <ul className="mt-[27px] grid gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-[38px] lg:gap-y-[46px]">
          {cards.map(({ slug, href, title, summary, image, reading }) => (
            <li key={slug} className="min-w-0">
              <article>
                <Link href={href} aria-label={href === '/post/' ? `${title} — daftar studi kasus` : undefined} className="group grid gap-[18px] rounded-xl">
                  {image && <Image src={image} alt="" width={385} height={216} className="aspect-[385/216] w-full rounded-xl border border-[var(--home-line)] object-cover" />}
                  <div className="grid gap-2">
                    {reading && <p className="text-[11px] leading-[1.36] font-semibold tracking-[1.45px] text-primary">BACAAN TERKAIT</p>}
                    <h3 className="!text-xl !leading-[1.35] !tracking-[-0.35px] group-hover:underline">{title}</h3>
                    {summary && <p className="text-base leading-[1.55] text-[var(--home-muted)]">{summary}</p>}
                  </div>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
