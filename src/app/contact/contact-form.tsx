'use client';

import type { FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const fields = [
  { name: 'name', label: 'Nama lengkap', placeholder: 'Nama Anda', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email bisnis', placeholder: 'nama@perusahaan.co.id', autoComplete: 'email', type: 'email', required: true },
  { name: 'company', label: 'Perusahaan', placeholder: 'Nama perusahaan', autoComplete: 'organization' },
  { name: 'phone', label: 'Nomor WhatsApp', placeholder: '+62', autoComplete: 'tel', type: 'tel' },
];

const labelClass = 'grid min-w-0 gap-1.5 text-[13px] leading-5 font-medium text-[var(--home-heading)]';
const inputClass = 'w-full min-w-0 rounded-[8px] border border-[#b9c7d6] bg-white px-3.5 py-3 text-[14px] leading-[21px] font-normal placeholder:text-[var(--home-muted)] focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-primary';

export default function ContactForm({ whatsappUrl }: { whatsappUrl: string }) {
  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = fields.flatMap(({ name, label }) => {
      const value = String(data.get(name) ?? '').trim();
      return value ? [`${label}: ${value}`] : [];
    });
    const brief = String(data.get('brief') ?? '').trim();
    const url = new URL(whatsappUrl);
    url.searchParams.set('text', ['Halo UPSENSE, saya ingin berkonsultasi.', '', ...lines, '', `Kebutuhan bisnis:\n${brief}`].join('\n'));
    window.location.assign(url.href);
  }

  return (
    <form method="post" onSubmit={openWhatsApp} aria-labelledby="consultation-title" className="grid gap-5">
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        {fields.map(({ label, ...input }) => (
          <label key={input.name} className={labelClass}>
            {label}
            <input {...input} pattern={input.name === 'name' ? '.*\\S.*' : undefined} className={`${inputClass} h-[50px]`} />
          </label>
        ))}
      </div>
      <label className={labelClass}>
        Kebutuhan bisnis
        <textarea
          name="brief"
          placeholder="Ceritakan kebutuhan atau tantangan Anda"
          required
          rows={4}
          className={`${inputClass} min-h-[120px] resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit" aria-describedby="contact-submit-note" className="h-12 gap-1 rounded-[8px] bg-primary px-3 text-[13px] font-semibold text-white has-[>svg]:px-3">
          Kirim Permintaan <ArrowUpRight className="size-3" aria-hidden="true" />
        </Button>
        <p id="contact-submit-note" className="text-[13px] text-[var(--home-muted)]">
          Pesan akan dibuka di WhatsApp untuk Anda kirim.
        </p>
      </div>
    </form>
  );
}
