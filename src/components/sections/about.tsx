import Image from 'next/image';
import styles from '@/components/home/home.module.css';

const values = [
  { title: 'Trust', translation: 'Kepercayaan', description: 'Menjaga kepercayaan lewat komunikasi terbuka.' },
  { title: 'Ownership', translation: 'Kepemilikan', description: 'Bertanggung jawab atas keputusan dan hasil.' },
  { title: 'Growth', translation: 'Pertumbuhan', description: 'Belajar dari setiap proyek dan masukan.' },
  { title: 'Excellence', translation: 'Keunggulan', description: 'Memeriksa detail yang menentukan kualitas.' },
  { title: 'Teamwork', translation: 'Kerjasama', description: 'Berbagi pengetahuan dan bekerja lintas peran.' },
  { title: 'Honesty', translation: 'Kejujuran', description: 'Jujur tentang kemajuan, risiko, dan batasan.' },
  { title: 'Empathy', translation: 'Empati', description: 'Memahami kebutuhan pengguna.' },
  { title: 'Reliability', translation: 'Keandalan', description: 'Menepati komitmen dan menjaga sistem tetap andal.' },
];

export default function AboutSection() {
  return (
    <>
      <section aria-labelledby="company-story-title" className={`${styles.container} grid items-center gap-6 py-12 lg:grid-cols-[52.19%_minmax(0,1fr)] lg:gap-[clamp(32px,4.79vw,69px)] lg:pt-[62px] lg:pb-[70px]`}>
        <picture className="block">
          <source
            type="image/webp"
            srcSet="/about/team-640.webp 640w, /about/team-1200.webp 1200w"
            sizes="(min-width: 1440px) 643px, (min-width: 1024px) 45vw, 86vw"
          />
          <Image
            src="/about/team-1200.webp"
            alt="Tim berdiskusi dan bekerja bersama di meja rapat"
            width={643}
            height={373}
            className="aspect-[643/373] w-full rounded-[18px] object-cover"
          />
        </picture>
        <div className="grid gap-[13px]">
          <h2 id="company-story-title">Dimulai dari memahami cara tim Anda bekerja.</h2>
          <p className="leading-[1.6] text-[var(--home-muted)]">
            Kami bekerja bersama tim operasional untuk memahami masalahnya sebelum menentukan teknologi. Dari discovery hingga dukungan setelah rilis, keputusan proyek berangkat dari kebutuhan bisnis.
          </p>
        </div>
      </section>

      <section aria-labelledby="company-values-title" className="border-t border-[var(--home-line)]">
        <div className={`${styles.container} py-12 lg:pt-[59px] lg:pb-[66px]`}>
          <h2 id="company-values-title">Nilai Inti Perusahaan</h2>
          <ul className="mt-[25px] grid gap-x-[18px] gap-y-[25px] min-[380px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-[26px]">
            {values.map(({ title, translation, description }) => (
              <li key={title} className="grid content-start gap-[7px] border-t border-[var(--home-line)] pt-[15px] pr-2 pb-2 lg:min-h-[166px]">
                <span className="grid size-6 place-items-center rounded-[5px] bg-[#eaf1f8] text-[10px] leading-[1.5] font-semibold text-primary" aria-hidden="true">
                  {title[0]}
                </span>
                <h3 lang="en" className="!text-[23px] !leading-[1.5] !tracking-[-0.4px]">{title}</h3>
                <p className="text-xs leading-[1.5] font-medium text-primary">{translation}</p>
                <p className="text-sm leading-[1.55] text-[var(--home-muted)]">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
