import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import styles from './home.module.css';

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="border-b border-[var(--home-line)] bg-[var(--home-tint)]">
      <div className={`${styles.container} grid items-center gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_45.13%] lg:gap-[clamp(30px,4.17vw,60px)] lg:pt-[68px] lg:pb-[70px]`}>
        <div className="grid justify-items-start gap-5">
          <h1 id="hero-title" className="text-[clamp(36px,6vw,54px)] leading-[1.09] tracking-[-0.046em] lg:text-[clamp(38px,4.24vw,61px)]">
            Software untuk<br className="hidden sm:block" /> Digitalisasi Bisnis Anda.
          </h1>
          <p className="max-w-[510px] text-base leading-[1.65] text-[var(--home-muted)]">
            Jasa transformasi digital yang mengikuti kebutuhan operasional perusahaan Anda, dari pengembangan software hingga otomasi alur kerja dan integrasi sistem.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild className="h-12 rounded-[8px] px-3.5 text-[13px] font-semibold">
              <Link href="/contact/">Jadwalkan Discovery Call</Link>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-[8px] border-primary/40 px-3.5 text-[13px] font-semibold text-zinc-950">
              <a href="#services">Lihat Layanan</a>
            </Button>
          </div>
        </div>
        <picture className="block w-full">
          <source
            type="image/webp"
            srcSet="/home/upsense-hero-640.webp 640w, /home/upsense-hero-1200.webp 1200w"
            sizes="(min-width: 1440px) 556px, (min-width: 1024px) 39vw, 86vw"
          />
          <Image
            src="/home/upsense-hero-1200.webp"
            alt="Ilustrasi dashboard UPSENSE dengan ringkasan bisnis dan tren pendapatan"
            width={556}
            height={373}
            loading="eager"
            fetchPriority="high"
            className="aspect-[556/373] w-full object-contain"
          />
        </picture>
      </div>
    </section>
  );
}
