import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['layanan-customisasi-software-bisnis'],
  description: 'Custom software untuk ERP, CRM, HRIS, warehouse, dashboard, dan workflow bisnis yang dirancang sesuai kebutuhan perusahaan.',
  alternates: { canonical: 'https://upsense.co.id/services/layanan-customisasi-software-bisnis/' },
};

const service = {
  name: "Layanan Customisasi Software Bisnis",
  title: "Software yang mengikuti cara bisnis Anda bekerja.",
  description: "UPSENSE merancang sistem digital yang menjawab proses unik perusahaan—mulai dari operasional, data, workflow, hingga kontrol manajemen yang membutuhkan visibilitas lebih baik.",
  image: {
    src: "/services/layanan-customisasi-software-bisnis-1200.webp",
    alt: "Custom business software development"
  },
  action: "Konsultasikan Sistem Anda",
  overview: {
    label: "Dibangun untuk Proses Anda",
    title: "Tidak semua masalah bisnis dapat diselesaikan oleh software yang sama.",
    paragraphs: [
      "Ketika spreadsheet, aplikasi terpisah, atau proses manual mulai menghambat eksekusi, custom software memberi ruang untuk membangun alur yang tepat. Kami menerjemahkan kebutuhan nyata tim Anda menjadi sistem yang jelas, dapat digunakan, dan siap berkembang."
    ]
  },
  label: "Custom Software Development",
  chapters: [
    {
      label: "Pendekatan Solusi",
      title: "Dari kompleksitas operasional menuju sistem yang terarah.",
      items: [
        {
          title: "Understand",
          text: "Memetakan proses, pengguna, data, dan risiko yang perlu diselesaikan."
        },
        {
          title: "Design & Deliver",
          text: "Menyusun prioritas solusi lalu membangun sistem melalui iterasi yang dapat dievaluasi."
        },
        {
          title: "Adopt & Improve",
          text: "Mendampingi penggunaan, integrasi, dan penyempurnaan sistem setelah go-live."
        }
      ]
    },
    {
      label: "Mengapa Custom Software?",
      title: "Karena sistem yang tepat membuat tim bisa fokus pada pekerjaan bernilai tinggi.",
      items: [
        {
          text: "Alur, fitur, dan laporan disesuaikan dengan proses bisnis alih-alih memaksa tim mengikuti template."
        },
        {
          text: "Sistem dapat terhubung dengan aplikasi atau data yang sudah menjadi bagian dari operasi Anda."
        },
        {
          text: "Prioritas implementasi dapat dibuat bertahap untuk memberi dampak tanpa mengganggu operasi sehari-hari."
        },
        {
          text: "Fondasi teknis dibuat agar fitur dan kapasitas dapat berkembang bersama kebutuhan perusahaan."
        }
      ]
    }
  ],
  capabilities: [
    {
      label: "Kapabilitas Sistem",
      title: "Built for operational clarity and control.",
      items: [
        {
          title: "ERP & Operations",
          text: "Menyatukan finance, procurement, inventory, dan proses operasional dalam alur yang lebih terkontrol."
        },
        {
          title: "CRM & HRIS",
          text: "Mengelola relasi pelanggan maupun data SDM berdasarkan proses kerja yang benar-benar digunakan tim."
        },
        {
          title: "Warehouse & Supply Flow",
          text: "Kontrol stok, pergerakan barang, dan visibilitas supply chain yang dapat disesuaikan dengan bisnis Anda."
        },
        {
          title: "Workflow Automation",
          text: "Mengurangi pekerjaan manual dengan approval, notifikasi, dan proses digital yang lebih konsisten."
        },
        {
          title: "Data & Integration",
          text: "Menghubungkan sistem internal, API pihak ketiga, serta data bisnis yang sebelumnya terpisah."
        },
        {
          title: "Access & Audit Control",
          text: "Hak akses berbasis peran dan jejak aktivitas untuk menjaga proses penting tetap akuntabel."
        }
      ]
    }
  ],
  contact: {
    title: "Siap membangun sistem yang selaras dengan bisnis Anda?",
    text: "Mari bahas proses yang ingin Anda perbaiki, data yang perlu disatukan, dan sistem yang paling memberi dampak untuk tim Anda.",
    action: "Hubungi UPSENSE"
  },
  serviceType: [
    "Custom Software Development",
    "ERP Development",
    "CRM Development",
    "Business Process Automation"
  ],
  schemaDescription: "Pengembangan custom software untuk ERP, CRM, HRIS, warehouse, dashboard, dan automation workflow bisnis."
};

export default function CustomSoftwarePage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/layanan-customisasi-software-bisnis/" schemaDescription={metadata.description} />;
}
