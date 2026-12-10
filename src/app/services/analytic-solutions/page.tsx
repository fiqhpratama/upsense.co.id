import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['analytic-solutions'],
  description: "Layanan analytic solutions dan business intelligence untuk mengubah data menjadi insight yang actionable. Dashboard, reporting, dan data visualization profesional.",
  keywords: "analytic solutions, business intelligence, data analytics, dashboard analytics, reporting system, data visualization, BI consultant jakarta",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: "https://upsense.co.id/services/analytic-solutions"
  },
  openGraph: {
    title: SITE_TITLES.servicesBySlug['analytic-solutions'],
    description: "Layanan analytic solutions untuk mengubah data menjadi insight yang actionable.",
    url: "https://upsense.co.id/services/analytic-solutions",
    type: "website",
  },
};

const service = {
  name: "Analytic Solutions",
  title: "Analytic Solutions",
  description: "Ubah data menjadi insight yang actionable dengan solusi analytics canggih. Dashboard interaktif, business intelligence, dan data visualization untuk pengambilan keputusan yang lebih baik.",
  image: {
    src: "/services/hero-1200.webp",
    alt: "Ilustrasi layanan pengembangan software UPSENSE"
  },
  action: "Konsultasi Gratis",
  overview: {
    title: "Maksimalkan Potensi Data Bisnis Anda",
    paragraphs: [
      "Dalam era big data, kemampuan untuk menganalisis dan memahami data menjadi kunci kesuksesan bisnis. UPSENSE menyediakan solusi analytic dan business intelligence yang membantu perusahaan mengubah data mentah menjadi insight yang actionable.",
      "Kami mengimplementasikan dashboard analytics, reporting system, dan data visualization tools yang powerful menggunakan teknologi seperti Power BI, Tableau, dan custom-built solutions yang disesuaikan dengan kebutuhan spesifik bisnis Anda.",
      "Tim data analyst kami yang berpengalaman akan bekerja sama dengan Anda untuk memahami KPI bisnis, merancang struktur data yang optimal, dan membangun solusi analytics yang memberikan value langsung untuk pengambilan keputusan strategis perusahaan."
    ]
  },
  chapters: [],
  capabilities: [
    {
      title: "Fitur Unggulan",
      items: [
        {
          title: "Interactive Dashboards",
          text: "Dashboard interaktif yang memudahkan pemantauan KPI dan metrics bisnis secara real-time."
        },
        {
          title: "Predictive Analytics",
          text: "Analisis prediktif untuk membantu perencanaan bisnis dan pengambilan keputusan strategis."
        },
        {
          title: "Data Integration",
          text: "Integrasi data dari berbagai sumber untuk analisis yang komprehensif dan holistik."
        },
        {
          title: "Custom Reports",
          text: "Laporan dan visualisasi data custom yang disesuaikan dengan kebutuhan bisnis Anda."
        }
      ]
    },
    {
      title: "Solusi Analytics yang Kami Tawarkan",
      items: [
        {
          title: "Business Intelligence Dashboard",
          text: "Dashboard BI interaktif dengan visualisasi real-time untuk monitoring KPI bisnis"
        },
        {
          title: "Sales & Marketing Analytics",
          text: "Analisis performa sales dan campaign marketing untuk optimasi ROI"
        },
        {
          title: "Financial Analytics & Reporting",
          text: "Laporan keuangan otomatis dengan analisis mendalam untuk decision making"
        },
        {
          title: "Operational Analytics",
          text: "Monitoring operasional dan efisiensi proses bisnis secara real-time"
        },
        {
          title: "Customer Analytics & Segmentation",
          text: "Analisis perilaku customer dan segmentasi untuk targeting yang lebih efektif"
        },
        {
          title: "Supply Chain Analytics",
          text: "Optimasi supply chain dengan predictive analytics dan inventory insights"
        },
        {
          title: "HR Analytics & Workforce Planning",
          text: "Analisis workforce, produktivitas, dan perencanaan SDM berbasis data"
        },
        {
          title: "Custom Data Visualization",
          text: "Visualisasi data custom yang disesuaikan dengan kebutuhan spesifik bisnis"
        }
      ]
    }
  ]
};

export default function AnalyticSolutionsPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/analytic-solutions/" schemaDescription={metadata.description} />;
}
