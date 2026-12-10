import styles from './home.module.css';

const steps = [
  ['Discovery Call', 'Memahami kebutuhan operasional, tantangan proses, dan tujuan bisnis Anda.'],
  ['Perencanaan', 'Merancang solusi, ruang lingkup, dan arsitektur sistem yang tepat.'],
  ['Pengembangan', 'Membangun sistem dengan delivery terstruktur dan update berkala.'],
  ['Test & Revisi', 'Memastikan sistem berjalan sesuai alur kerja sebelum digunakan penuh.'],
  ['Peluncuran & Support', 'Rilis, pendampingan, serta maintenance berkelanjutan.'],
];

export default function Methodology() {
  return (
    <section aria-labelledby="methodology-title" className="bg-[var(--home-tint)]">
      <div className={`${styles.container} py-12 lg:pt-[62px] lg:pb-16`}>
        <div className="grid gap-2">
          <p className={styles.eyebrow}>Cara Kami Bekerja</p>
          <h2 id="methodology-title">Metodologi UPSENSE</h2>
          <p>Dari memahami proses bisnis Anda hingga mendampingi tim setelah sistem diluncurkan.</p>
        </div>
        <ol className="mt-[26px] grid gap-[22px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {steps.map(([title, description], index) => (
            <li key={title} className="grid content-start gap-[11px] border-t border-[var(--home-line)] pt-4 pr-2 pb-2.5">
              <span className="grid size-[30px] place-items-center rounded-full bg-[#EAF1F8] text-[13px] font-medium text-primary" aria-hidden="true">
                0{index + 1}
              </span>
              <div>
                <h3>{title}</h3>
                <p className="mt-1.5">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
