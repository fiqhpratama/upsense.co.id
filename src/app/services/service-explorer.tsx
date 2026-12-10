'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { services } from '@/data/services';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import styles from '@/components/home/home.module.css';

const labels: Record<string, string> = {
  'Custom Software Development': 'Custom Software',
  'Workflow & Automation': 'Workflow & AI',
  'Website Development': 'Website',
  'ERP Customization': 'ERP',
  'Mobile App Development': 'Mobile App',
  'MVP Development': 'MVP',
  'Maintenance & Support': 'Maintenance',
};

const descriptions: Record<string, string> = {
  'Custom Software Development': 'Solusi software yang direncanakan sesuai alur kerja dan kebutuhan spesifik perusahaan Anda.',
  'Website Development': 'Membangun website scalable berperforma tinggi dengan struktur modern dan user journey yang berorientasi pada konversi.',
  'ERP Customization': 'Menyesuaikan modul ERP dengan alur kerja bisnis untuk kontrol, akurasi, dan kelancaran operasional yang lebih baik.',
  'MVP Development': 'Memastikan ide produk yang unggul dan tangguh untuk memvalidasi kebutuhan pasar serta mempercepat iterasi produk.',
};

const choices = services.map((service, index) => ({
  ...service,
  number: String(index + 1).padStart(2, '0'),
  label: labels[service.title] ?? service.title,
  description: descriptions[service.title] ?? service.description,
}));

export default function ServiceExplorer() {
  const isMobile = useIsMobile();

  return (
    <section id="jelajahi-layanan" aria-labelledby="explorer-title" className={`${styles.container} py-12 lg:pt-[72px] lg:pb-[66px]`}>
      <h2 id="explorer-title" className="!text-[clamp(32px,4vw,42px)] !tracking-[-1.4px]">Jelajahi layanan</h2>
      <Tabs
        defaultValue={choices[0].label}
        orientation={isMobile ? 'horizontal' : 'vertical'}
        className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(216px,24.35%)_minmax(0,1fr)] lg:gap-9"
      >
        <TabsList aria-label="Pilihan layanan" className="-m-1 h-auto w-auto max-w-full content-start items-start justify-start gap-[3px] self-start overflow-x-auto overscroll-x-contain rounded-none bg-transparent p-1 md:flex-col md:overflow-visible">
          {choices.map(({ label, number }) => (
            <TabsTrigger
              key={label}
              value={label}
              className="group h-[52px] min-w-0 shrink-0 flex-none justify-start gap-[9px] rounded-none border-0 border-b border-[var(--home-line)] bg-white px-3 text-left text-base text-[var(--home-heading)] hover:bg-[var(--home-tint)] data-[state=active]:rounded-[6px] data-[state=active]:border-transparent data-[state=active]:bg-[#eaf1f8] data-[state=active]:text-primary data-[state=active]:shadow-[inset_2px_0_#013e77] md:w-full"
            >
              <span className="text-[11px] text-[var(--home-muted)] group-data-[state=active]:text-primary" aria-hidden="true">{number}</span>
              <span className="min-w-0 flex-1 md:whitespace-normal">{label}</span>
              <ArrowUpRight className="size-4 group-data-[state=active]:hidden" aria-hidden="true" />
              <ArrowRight className="hidden size-4 group-data-[state=active]:block" aria-hidden="true" />
            </TabsTrigger>
          ))}
        </TabsList>
        {choices.map(({ number, label, title, description, capabilities }) => (
          <TabsContent
            key={label}
            value={label}
            className="rounded-2xl bg-[var(--home-tint)] px-5 py-[26px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-8 lg:min-h-[426px]"
          >
            <div className="grid justify-items-start gap-4">
              <p className={`${styles.eyebrow} !tracking-[1.35px]`}>{number} / {label}</p>
              <h3 className="!text-[clamp(26px,4vw,36px)] !leading-[1.16] !tracking-[-1.4px]">{title}</h3>
              <p>{description}</p>
              <div className={`grid w-full gap-4 border-t border-[var(--home-line)] pt-4 ${number === '01' ? 'lg:grid-cols-2 lg:gap-7' : ''}`}>
                {number === '01' && (
                  <dl className="grid content-start gap-2">
                    <dt className="text-[10px] font-medium uppercase">Kebutuhan Bisnis</dt>
                    <dd className="text-zinc-950">Aplikasi yang tersedia tidak mengikuti proses internal.</dd>
                    <dt className="text-[10px] font-medium uppercase">Pendekatan UPSENSE</dt>
                    <dd>Rancang sistem berdasarkan cara kerja tim, lalu hubungkan dengan aplikasi yang sudah digunakan.</dd>
                  </dl>
                )}
                <div className="grid content-start gap-2">
                  <p className="!text-[10px] font-medium uppercase">Cakupan Pekerjaan</p>
                  <ul className="grid gap-2 text-sm text-zinc-950">
                    {capabilities.map(capability => (
                      <li key={capability} className="flex items-center gap-[7px]">
                        <Check className="size-[15px] shrink-0 text-primary" aria-hidden="true" />{capability}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Button asChild className="h-12 gap-1 rounded-[8px] text-[13px] font-semibold has-[>svg]:px-3.5">
                <Link href="/contact/">Konsultasi Layanan Ini <ArrowUpRight className="size-3" aria-hidden="true" /></Link>
              </Button>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
