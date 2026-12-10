import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['layanan-pengembangan-website'],
  description: 'Pengembangan website custom untuk perusahaan: cepat, aman, scalable, dan terintegrasi dengan proses bisnis Anda.',
  alternates: { canonical: 'https://upsense.co.id/services/layanan-pengembangan-website/' },
};

const service = {
  name: "Layanan Pengembangan Website",
  title: "Website yang bekerja untuk pertumbuhan bisnis.",
  description: "UPSENSE membangun website perusahaan dan platform web yang tidak hanya terlihat profesional, tetapi juga siap menangani kebutuhan konten, integrasi, dan proses bisnis yang terus berkembang.",
  image: {
    src: "/services/layanan-pengembangan-website-1200.webp",
    alt: "Website development dashboard"
  },
  action: "Konsultasikan Website Anda",
  overview: {
    label: "Lebih dari Company Profile",
    title: "Website adalah fondasi digital yang menghubungkan brand, proses, dan pelanggan.",
    paragraphs: [
      "Kami memulai dari tujuan bisnis, perilaku pengguna, dan kebutuhan operasional. Hasilnya adalah website yang punya arah: memperkuat kepercayaan, memudahkan pelanggan menemukan informasi, dan mendukung proses internal melalui fitur yang tepat."
    ]
  },
  label: "Website Development",
  chapters: [
    {
      label: "Pendekatan Solusi",
      title: "Dari kebutuhan nyata menuju platform yang siap digunakan.",
      items: [
        {
          title: "Discover",
          text: "Memahami tujuan, audiens, proses, dan prioritas digital perusahaan."
        },
        {
          title: "Design & Build",
          text: "Menyusun struktur informasi, pengalaman pengguna, serta arsitektur teknis yang tepat."
        },
        {
          title: "Launch & Improve",
          text: "Menguji, meluncurkan, dan menyempurnakan platform berdasarkan kebutuhan bisnis."
        }
      ]
    },
    {
      label: "Mengapa UPSENSE?",
      title: "Website yang dibangun untuk terus relevan ketika bisnis bertumbuh.",
      items: [
        {
          text: "Desain dan arsitektur berangkat dari tujuan bisnis, bukan sekadar template visual."
        },
        {
          text: "Fitur dapat disesuaikan untuk integrasi data, workflow, dan kebutuhan stakeholder."
        },
        {
          text: "Struktur teknis dipikirkan untuk performa, keamanan, serta pengembangan bertahap."
        },
        {
          text: "Tim yang sama dapat mendampingi dari discovery hingga perbaikan pasca-peluncuran."
        }
      ]
    }
  ],
  capabilities: [
    {
      label: "Kapabilitas Website",
      title: "Built for clarity, conversion, and scale.",
      items: [
        {
          title: "Corporate & Brand Website",
          text: "Website yang menyampaikan positioning, layanan, dan kredibilitas perusahaan dengan jelas."
        },
        {
          title: "Web Platform Custom",
          text: "Portal, dashboard, dan workflow berbasis web yang mengikuti kebutuhan operasional Anda."
        },
        {
          title: "System Integration",
          text: "Integrasi dengan CRM, ERP, payment gateway, form inquiry, dan layanan bisnis lain."
        },
        {
          title: "Multilingual & Content-ready",
          text: "Struktur konten dan CMS yang siap mendukung komunikasi untuk berbagai pasar."
        },
        {
          title: "Performance & SEO Foundation",
          text: "Fondasi teknis yang mendukung kecepatan akses, keterbacaan mesin pencari, dan pengalaman pengguna."
        },
        {
          title: "Secure by Design",
          text: "Kontrol akses, validasi, dan praktik engineering yang mempertimbangkan keamanan sejak awal."
        }
      ]
    }
  ],
  contact: {
    title: "Siap membangun website yang lebih dari sekadar tampilan?",
    text: "Mari diskusikan tujuan digital, kompleksitas proses, dan fondasi website yang paling relevan untuk bisnis Anda.",
    action: "Hubungi UPSENSE"
  },
  serviceType: [
    "Website Development",
    "Corporate Website",
    "Custom Web Platform"
  ],
  schemaDescription: "Pengembangan website custom yang aman, scalable, terintegrasi, dan berorientasi pada pertumbuhan bisnis."
};

export default function WebsiteDevelopmentPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/layanan-pengembangan-website/" schemaDescription={metadata.description} />;
}
