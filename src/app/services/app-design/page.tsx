import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['app-design'],
  description: "Layanan design aplikasi mobile untuk Android dan iOS. UI/UX design yang native, intuitive, dan mengikuti design guidelines platform.",
  keywords: "app design, mobile app design, android app design, iOS app design, mobile UI UX, app interface design, jasa design aplikasi jakarta",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: "https://upsense.co.id/services/app-design"
  },
  openGraph: {
    title: SITE_TITLES.servicesBySlug['app-design'],
    description: "Layanan design aplikasi mobile untuk Android dan iOS dengan UI/UX yang intuitive.",
    url: "https://upsense.co.id/services/app-design",
    type: "website",
  },
};

const service = {
  name: "App Design",
  title: "App Design",
  description: "Desain aplikasi mobile yang intuitif dan engaging untuk iOS dan Android. Kombinasi sempurna antara estetika modern dan fungsionalitas yang user-friendly.",
  image: {
    src: "/services/hero-1200.webp",
    alt: "Ilustrasi layanan pengembangan software UPSENSE"
  },
  action: "Konsultasi Gratis",
  overview: {
    title: "Mobile Experience yang Memorable",
    paragraphs: [
      "Mobile app adalah salah satu touchpoint terpenting antara brand dan customers. UPSENSE menyediakan layanan app design yang fokus pada creating exceptional mobile experience yang native, intuitive, dan engaging.",
      "Tim mobile designer kami memahami perbedaan fundamental antara design untuk Android dan iOS. Kami mengikuti Material Design guidelines untuk Android dan Human Interface Guidelines untuk iOS, sambil tetap mempertahankan brand identity yang konsisten across platforms.",
      "Dari onboarding flow yang smooth, navigation yang intuitif, hingga micro-interactions yang delightful - setiap detail dirancang dengan cermat untuk memberikan pengalaman mobile terbaik bagi users Anda."
    ]
  },
  chapters: [],
  capabilities: [
    {
      title: "Keunggulan App Design Kami",
      items: [
        {
          title: "Native Design",
          text: "Design yang mengikuti guidelines Android Material Design dan iOS Human Interface Guidelines."
        },
        {
          title: "Multi-Device Support",
          text: "Optimasi design untuk berbagai ukuran layar, dari smartphone hingga tablet."
        },
        {
          title: "Intuitive Interface",
          text: "Interface yang mudah dipahami dan digunakan dengan navigation flow yang jelas."
        },
        {
          title: "Delightful Experience",
          text: "Micro-interactions dan animations yang membuat pengalaman menggunakan app lebih menyenangkan."
        }
      ]
    },
    {
      title: "Jenis App Design yang Kami Tawarkan",
      items: [
        {
          title: "Android App UI/UX Design",
          text: "Design native Android dengan Material Design guidelines untuk pengalaman optimal"
        },
        {
          title: "iOS App UI/UX Design",
          text: "Design native iOS mengikuti Human Interface Guidelines untuk seamless experience"
        },
        {
          title: "Cross-Platform App Design",
          text: "Design konsisten untuk multi-platform dengan adaptasi untuk setiap OS"
        },
        {
          title: "E-Commerce Mobile App",
          text: "Design toko online mobile dengan fokus pada conversion dan user engagement"
        },
        {
          title: "Social Media App",
          text: "Design aplikasi sosial dengan fokus pada interaksi user dan content sharing"
        },
        {
          title: "Productivity & Business App",
          text: "Design aplikasi produktivitas dan bisnis yang efisien dan user-friendly"
        },
        {
          title: "Gaming & Entertainment App",
          text: "Design aplikasi gaming dan entertainment dengan UI yang engaging dan immersive"
        },
        {
          title: "Healthcare & Fitness App",
          text: "Design aplikasi kesehatan dan fitness dengan fokus pada usability dan tracking"
        }
      ]
    }
  ]
};

export default function AppDesignPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/app-design/" schemaDescription={metadata.description} />;
}
