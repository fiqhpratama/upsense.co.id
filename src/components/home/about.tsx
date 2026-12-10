import Link from 'next/link';
import styles from './home.module.css';

export default function About() {
  return (
    <section id="about-us" aria-labelledby="about-title" className="bg-[var(--home-tint)]">
      <div className={`${styles.container} grid gap-4 py-12 lg:grid-cols-[minmax(310px,350px)_1fr] lg:gap-[68px] lg:pt-[58px] lg:pb-[60px]`}>
        <h2 id="about-title">Tentang UPSENSE</h2>
        <div>
          <p className="max-w-[740px] lg:min-h-[69px]">
            PT UPSENSE Teknologi Indonesia adalah perusahaan konsultan IT dan pengembang software berbasis di Jakarta Utara. Kami membantu perusahaan mendigitalkan alur kerja dan mengganti sistem lama secara bertahap.
          </p>
          <Link href="/about/" className={`${styles.touchLink} mt-[13px] inline-block text-sm text-zinc-950 hover:text-primary hover:underline`}>
            Kenali UPSENSE<span className="ml-1" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
