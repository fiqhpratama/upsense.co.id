import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['web-development'],
  description: "Layanan pembuatan website profesional dan web application custom. Company profile, e-commerce, web portal, dan sistem berbasis web untuk bisnis Anda.",
  keywords: "web development, pembuatan website, website company profile, web application, jasa website jakarta, web developer indonesia",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: "https://upsense.co.id/services/web-development"
  },
  openGraph: {
    title: SITE_TITLES.servicesBySlug['web-development'],
    description: "Layanan pembuatan website profesional dan web application custom untuk bisnis Anda.",
    url: "https://upsense.co.id/services/web-development",
    type: "website",
  },
};

const service = {
  name: "Web Development",
  title: "Web Development",
  description: "Layanan pembuatan website profesional yang responsif, cepat, dan SEO-friendly. Dari company profile hingga aplikasi web kompleks, kami siap mewujudkan kebutuhan digital Anda.",
  image: {
    src: "/services/hero-1200.webp",
    alt: "Ilustrasi layanan pengembangan software UPSENSE"
  },
  action: "Konsultasi Gratis",
  overview: {
    title: "Solusi Web Development Terpercaya",
    paragraphs: [
      "Di era digital ini, website bukan hanya sekadar online presence, tetapi merupakan aset penting untuk pertumbuhan bisnis. UPSENSE menyediakan layanan web development yang komprehensif, mulai dari website company profile yang elegan hingga web application yang kompleks.",
      "Kami menggunakan teknologi web terkini seperti React, Next.js, Node.js, dan framework modern lainnya untuk memastikan website Anda tidak hanya tampil menarik, tetapi juga cepat, aman, dan mudah dikembangkan di masa depan.",
      "Setiap proyek web development kami dirancang dengan pendekatan user-centric, SEO-friendly, dan mobile-responsive untuk memberikan pengalaman terbaik bagi pengunjung website Anda."
    ]
  },
  chapters: [],
  capabilities: [
    {
      title: "Mengapa Memilih Kami?",
      items: [
        {
          title: "Responsive Design",
          text: "Website yang tampil sempurna di semua perangkat, dari desktop hingga smartphone."
        },
        {
          title: "Fast Performance",
          text: "Optimasi kecepatan loading untuk pengalaman pengguna yang optimal dan SEO yang lebih baik."
        },
        {
          title: "Secure & Reliable",
          text: "Keamanan tingkat enterprise dengan SSL, backup rutin, dan monitoring 24/7."
        },
        {
          title: "Mobile First",
          text: "Didesain dengan pendekatan mobile-first untuk menjangkau pengguna mobile yang terus bertumbuh."
        }
      ]
    },
    {
      title: "Jenis Website yang Kami Buat",
      items: [
        {
          title: "Company Profile Website",
          text: "Website profesional untuk membangun brand identity dan kredibilitas perusahaan Anda di dunia digital."
        },
        {
          title: "E-Commerce & Online Store",
          text: "Toko online lengkap dengan sistem pembayaran, manajemen produk, dan tracking order untuk bisnis Anda."
        },
        {
          title: "Web Portal & Dashboard",
          text: "Portal informasi dan dashboard interaktif untuk monitoring data dan manajemen konten secara real-time."
        },
        {
          title: "Landing Page & Campaign Site",
          text: "Landing page yang conversion-focused untuk campaign marketing dan lead generation yang efektif."
        },
        {
          title: "Blog & Content Management System",
          text: "Platform blog dan CMS yang mudah digunakan untuk mengelola dan mempublikasikan konten Anda."
        },
        {
          title: "Booking & Reservation System",
          text: "Sistem booking online untuk mengelola reservasi, jadwal, dan appointment secara otomatis."
        },
        {
          title: "Learning Management System (LMS)",
          text: "Platform e-learning lengkap dengan fitur course management, quiz, dan tracking progress siswa."
        },
        {
          title: "Custom Web Application",
          text: "Aplikasi web custom sesuai kebutuhan spesifik bisnis Anda dengan fitur dan fungsionalitas yang tailormade."
        }
      ]
    }
  ]
};

export default function WebDevelopmentPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/web-development/" schemaDescription={metadata.description} />;
}
