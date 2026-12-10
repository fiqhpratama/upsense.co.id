import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['layanan-pembuatan-aplikasi-mobile'],
  description: 'Pengembangan aplikasi mobile Android, iOS, dan cross-platform yang terintegrasi, aman, dan siap berkembang.',
  alternates: { canonical: 'https://upsense.co.id/services/layanan-pembuatan-aplikasi-mobile/' },
};

const service = {
  name: "Layanan Pembuatan Aplikasi Mobile",
  title: "Aplikasi mobile yang membawa layanan Anda lebih dekat ke pengguna.",
  description: "UPSENSE membangun aplikasi Android, iOS, dan cross-platform yang menyatukan pengalaman pengguna, data bisnis, serta proses operasional dalam satu produk yang siap tumbuh.",
  image: {
    src: "/services/layanan-pembuatan-aplikasi-mobile-1200.webp",
    alt: "Mobile application development"
  },
  action: "Konsultasikan Aplikasi Anda",
  overview: {
    label: "Aplikasi yang Berarti",
    title: "Mobile bukan sekadar channel, namun pengalaman layanan yang selalu dekat.",
    paragraphs: [
      "Aplikasi yang efektif membantu pelanggan atau tim internal menyelesaikan tugas penting dengan lebih cepat. Karena itu, kami menghubungkan kebutuhan pengguna dengan proses bisnis, desain UI/UX yang jelas, dan fondasi teknis yang andal sejak tahap awal."
    ]
  },
  label: "Mobile App Development",
  chapters: [
    {
      label: "Pendekatan Pengembangan",
      title: "Terarah dari ide sampai aplikasi siap dipakai.",
      items: [
        {
          title: "Plan",
          text: "Menentukan tujuan produk, kebutuhan pengguna, dan prioritas fitur yang relevan."
        },
        {
          title: "Design & Develop",
          text: "Merancang pengalaman mobile lalu membangunnya dalam iterasi yang transparan."
        },
        {
          title: "Test & Launch",
          text: "Menguji alur penting, mempersiapkan rilis, dan mendampingi proses go-live."
        }
      ]
    },
    {
      label: "Mengapa UPSENSE?",
      title: "Membangun aplikasi dengan arah produk dan ketahanan teknis yang sama kuat.",
      items: [
        {
          text: "Perencanaan berangkat dari tujuan bisnis dan kebutuhan pengguna, bukan daftar fitur semata."
        },
        {
          text: "Pengalaman pengguna dirancang untuk konteks mobile yang cepat, fokus, dan mudah digunakan."
        },
        {
          text: "Aplikasi dapat terhubung dengan API, dashboard, maupun sistem yang sudah berjalan."
        },
        {
          text: "Proses pengembangan memberi ruang untuk evaluasi dan penyempurnaan di setiap tahap penting."
        }
      ]
    }
  ],
  capabilities: [
    {
      label: "Kapabilitas Mobile",
      title: "Built for reliable mobile experiences.",
      items: [
        {
          title: "Android & iOS",
          text: "Aplikasi mobile yang dirancang untuk pengalaman pengguna konsisten di platform utama."
        },
        {
          title: "Cross-platform Delivery",
          text: "Satu fondasi pengembangan untuk mempercepat delivery tanpa mengabaikan kualitas pengalaman."
        },
        {
          title: "Backend & API Integration",
          text: "Koneksi yang andal ke sistem internal, layanan pihak ketiga, dan data bisnis Anda."
        },
        {
          title: "Engagement Features",
          text: "Notifikasi, workflow, dan fitur mobile yang membantu pengguna tetap terhubung dengan layanan Anda."
        },
        {
          title: "Quality Assurance",
          text: "Pengujian terarah untuk memastikan alur penting bekerja dengan baik sebelum aplikasi diluncurkan."
        },
        {
          title: "Security & Scalability",
          text: "Penerapan kontrol keamanan dan arsitektur yang siap mengikuti pertumbuhan produk."
        }
      ]
    }
  ],
  contact: {
    title: "Siap mengubah ide aplikasi menjadi produk yang siap tumbuh?",
    text: "Mari bahas kebutuhan pengguna, prioritas fitur, serta fondasi teknis yang paling tepat untuk aplikasi Anda.",
    action: "Hubungi UPSENSE"
  },
  serviceType: [
    "Mobile App Development",
    "Android App Development",
    "iOS App Development",
    "Cross-platform App Development"
  ],
  schemaDescription: "Pengembangan aplikasi mobile Android, iOS, dan cross-platform yang terintegrasi, aman, dan scalable."
};

export default function MobileAppDevelopmentPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/layanan-pembuatan-aplikasi-mobile/" schemaDescription={metadata.description} />;
}
