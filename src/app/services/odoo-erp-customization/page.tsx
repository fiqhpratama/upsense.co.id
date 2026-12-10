import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['odoo-erp-customization'],
  description: 'Odoo ERP yang disesuaikan dengan alur accounting, finance, inventory, dan warehouse perusahaan Anda.',
  alternates: { canonical: 'https://upsense.co.id/services/odoo-erp-customization/' },
};

const service = {
  name: "Odoo ERP Customization",
  title: "Odoo ERP Customization",
  description: "ERP tidak seharusnya memaksa perusahaan mengikuti sistem. UPSENSE mengonfigurasi Odoo agar selaras dengan alur finance, inventory, dan kontrol operasional Anda.",
  image: {
    src: "/home/odoo.webp",
    alt: "Tampilan Odoo ERP Customization"
  },
  action: "Konsultasikan Kebutuhan Anda",
  overview: {
    label: "Penjelasan",
    title: "ERP yang mengikuti cara bisnis Anda bekerja.",
    paragraphs: [
      "Odoo ERP Customization adalah layanan implementasi dan penyesuaian Odoo untuk organisasi yang membutuhkan sistem finance dan warehouse yang rapi, terhubung, dan dapat dipertanggungjawabkan. Kami memulai dari proses nyata tim Anda—bukan dari asumsi template."
    ]
  },
  label: "Enterprise ERP Solution",
  chapters: [
    {
      label: "Ringkasan Solusi",
      title: "Satu platform untuk kontrol yang lebih baik.",
      items: [
        {
          title: "Discover",
          text: "Memetakan proses, prioritas, dan titik kontrol bisnis."
        },
        {
          title: "Configure",
          text: "Menyesuaikan modul serta workflow Odoo dengan kebutuhan operasional."
        },
        {
          title: "Enable",
          text: "Mendampingi go-live, pelatihan pengguna, dan penyempurnaan sistem."
        }
      ]
    },
    {
      label: "Mengapa harus Odoo ERP Customization?",
      title: "Karena proses yang jelas membuat pertumbuhan lebih terkendali.",
      items: [
        {
          text: "Mengurangi pekerjaan manual dan data yang tersebar di spreadsheet."
        },
        {
          text: "Menyatukan finance, procurement, inventory, dan warehouse dalam satu sumber data."
        },
        {
          text: "Membuat approval dan pelaporan lebih transparan untuk manajemen."
        },
        {
          text: "Memberi fondasi ERP yang dapat berkembang seiring kebutuhan perusahaan."
        }
      ]
    }
  ],
  capabilities: [
    {
      label: "Fitur Utama",
      title: "Built for accountable operations.",
      items: [
        {
          title: "Accounting & Finance",
          text: "Chart of accounts, invoicing, approval, cash flow, dan laporan keuangan yang mengikuti struktur bisnis Anda."
        },
        {
          title: "Inventory & Warehouse",
          text: "Kontrol stok, pergerakan barang, multi-warehouse, serta traceability operasional dalam satu alur."
        },
        {
          title: "Workflow Approval",
          text: "Aturan persetujuan yang jelas untuk transaksi, pembelian, dan proses penting perusahaan."
        },
        {
          title: "Management Dashboard",
          text: "Ringkasan operasional dan keuangan yang mudah dibaca untuk pengambilan keputusan lebih cepat."
        },
        {
          title: "Document Control",
          text: "Dokumen transaksi, audit trail, dan pencatatan proses yang lebih rapi dan dapat ditelusuri."
        },
        {
          title: "Role-based Access",
          text: "Hak akses berbasis peran untuk menjaga data sensitif tetap berada pada pihak yang berwenang."
        }
      ]
    }
  ],
  contact: {
    title: "Siap menyatukan operasi Anda dalam satu ERP?",
    text: "Mulai dengan pembahasan kebutuhan bisnis, alur proses, dan prioritas implementasi yang paling memberi dampak.",
    action: "Hubungi UPSENSE"
  },
  serviceType: [
    "Odoo ERP Customization",
    "Accounting & Finance System",
    "Inventory Warehouse Management"
  ],
  schemaDescription: "Implementasi dan penyesuaian Odoo ERP untuk accounting, finance, inventory, warehouse, workflow approval, dan pelaporan bisnis."
};

export default function OdooErpCustomizationPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/odoo-erp-customization/" schemaDescription={metadata.description} />;
}
