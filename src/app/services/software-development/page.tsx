import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['software-development'],
  description: "Layanan software development profesional untuk ERP, HRIS, CRM, dan sistem bisnis custom. Solusi tailormade dengan teknologi terkini untuk perusahaan Anda.",
  keywords: "software development, custom software, ERP development, HRIS development, CRM development, tailormade software, jasa software development jakarta",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: "https://upsense.co.id/services/software-development"
  },
  openGraph: {
    title: SITE_TITLES.servicesBySlug['software-development'],
    description: "Layanan software development profesional untuk ERP, HRIS, CRM, dan sistem bisnis custom.",
    url: "https://upsense.co.id/services/software-development",
    type: "website",
  },
};

const service = {
  name: "Software Development Custom",
  title: "Software Development Custom",
  description: "Solusi pengembangan software tailormade untuk ERP, HRIS, CRM, dan sistem bisnis lainnya. Kami membantu perusahaan Anda dalam transformasi digital dengan aplikasi yang tepat sasaran.",
  image: {
    src: "/services/hero-1200.webp",
    alt: "Ilustrasi layanan pengembangan software UPSENSE"
  },
  action: "Konsultasi Gratis",
  overview: {
    title: "Kenapa Memilih Software Development Kami?",
    paragraphs: [
      "UPSENSE adalah mitra terpercaya untuk pengembangan software custom yang dirancang khusus sesuai kebutuhan bisnis Anda. Dengan pengalaman lebih dari 5 tahun, kami telah membantu berbagai perusahaan dari berbagai industri untuk mengoptimalkan proses bisnis mereka.",
      "Kami mengkhususkan diri dalam pengembangan sistem ERP (Enterprise Resource Planning), HRIS (Human Resource Information System), CRM (Customer Relationship Management), dan berbagai aplikasi bisnis lainnya yang dapat disesuaikan dengan workflow perusahaan Anda.",
      "Tim developer kami yang berpengalaman akan bekerja sama dengan Anda dari tahap konsultasi, perencanaan, development, hingga deployment dan maintenance untuk memastikan solusi yang kami berikan memberikan value maksimal bagi bisnis Anda."
    ]
  },
  chapters: [],
  capabilities: [
    {
      title: "Keunggulan Layanan Kami",
      items: [
        {
          title: "Custom Development",
          text: "Pengembangan software sesuai kebutuhan bisnis Anda dengan teknologi terkini dan best practices."
        },
        {
          title: "System Integration",
          text: "Integrasi sistem yang mulus dengan aplikasi existing untuk meningkatkan efisiensi operasional."
        },
        {
          title: "Scalable Architecture",
          text: "Arsitektur yang dapat berkembang seiring pertumbuhan bisnis Anda tanpa hambatan."
        },
        {
          title: "Fast Deployment",
          text: "Proses development yang efisien dengan metodologi Agile untuk delivery yang cepat."
        }
      ]
    },
    {
      title: "Layanan & Aplikasi yang kami kembangkan",
      items: [
        {
          title: "ERP Customizable",
          text: "Sistem ERP yang dapat disesuaikan dengan proses bisnis perusahaan Anda untuk mengelola seluruh operasional secara terintegrasi."
        },
        {
          title: "Sales Order System",
          text: "Aplikasi manajemen pesanan penjualan yang memudahkan tracking order, invoice, dan pembayaran pelanggan."
        },
        {
          title: "Finance & Budget System",
          text: "Sistem keuangan dan budgeting untuk monitoring cash flow, laporan keuangan, dan perencanaan anggaran perusahaan."
        },
        {
          title: "HRIS (Human Resource Information System)",
          text: "Solusi HR lengkap untuk payroll, absensi, cuti, performance review, dan manajemen karyawan."
        },
        {
          title: "Inventory & Supply Chain System",
          text: "Sistem manajemen inventory dan supply chain untuk kontrol stok, warehouse, dan distribusi barang."
        },
        {
          title: "Website Company Profile",
          text: "Website profesional untuk company profile dengan desain modern, SEO-friendly, dan responsive di semua device."
        },
        {
          title: "Bill of Materials System",
          text: "Aplikasi untuk mengelola Bill of Materials (BOM), product structure, dan komponen produksi manufaktur."
        },
        {
          title: "Membership Gate System",
          text: "Sistem manajemen keanggotaan dan akses kontrol untuk mengelola member, subscription, dan hak akses secara otomatis."
        },
        {
          title: "Cloud Software Application",
          text: "Aplikasi berbasis cloud yang dapat diakses kapan saja, dimana saja dengan keamanan tinggi dan skalabilitas optimal."
        }
      ]
    }
  ]
};

export default function SoftwareDevelopmentPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/software-development/" schemaDescription={metadata.description} />;
}
