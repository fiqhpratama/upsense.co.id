import Image from 'next/image';
import styles from './home.module.css';

const logos = [
  ['CashUP', 'cashup.svg'],
  ['Adelle', 'logo-adelle-gray.png'],
  ['PT Tunggal Idaman Abdi', 'logo-pt-tunggal-idaman-abdi-gray.png'],
  ['TOSTEM Dealer dan Morton Intikarya', 'logo-tostem-gray.png'],
  ['Morton', 'morton-gray.png'],
  ['Procar', 'procar-gray.png'],
  ['ATS IS', 'ats-is-gray.png'],
];

export default function ClientStrip() {
  return (
    <section aria-labelledby="clients-title" className="border-t border-[var(--home-line)]">
      <div className={`${styles.container} grid gap-5 py-12 lg:pt-[53px] lg:pb-[54px]`}>
        <h2 id="clients-title">Industri &amp; Klien</h2>
        <p>Farmasi, manufaktur, logistik, asuransi, ritel, dan fintech.</p>
        <ul className="flex flex-wrap justify-center gap-[17px]">
          {logos.map(([name, file]) => (
            <li key={name} className="min-w-0 basis-[calc((100%_-_34px)/3)] sm:basis-[calc((100%_-_68px)/5)] lg:flex-1">
              <Image
                src={`/home/${file}`}
                alt={name}
                width={106}
                height={43}
                className={`mx-auto h-[43px] w-full max-w-[106px] object-contain grayscale ${name === 'Morton' ? 'brightness-[0.3]' : ''}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
