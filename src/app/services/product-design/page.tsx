import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['product-design'],
  description: "Layanan product design dan UI/UX design profesional. User research, wireframing, prototyping, dan visual design untuk produk digital yang user-friendly.",
  keywords: "product design, UI design, UX design, user experience, user interface, wireframing, prototyping, design thinking, jasa design UI UX jakarta",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: "https://upsense.co.id/services/product-design"
  },
  openGraph: {
    title: SITE_TITLES.servicesBySlug['product-design'],
    description: "Layanan product design dan UI/UX design untuk produk digital yang user-friendly.",
    url: "https://upsense.co.id/services/product-design",
    type: "website",
  },
};

const service = {
  name: "Product Design",
  title: "Product Design",
  description: "Desain produk digital yang user-centric dengan fokus pada UX/UI excellence. Dari riset user hingga prototype interaktif, kami ciptakan pengalaman digital yang memorable.",
  image: {
    src: "/services/product-design-1200.webp",
    alt: "Product design collaboration and interface planning"
  },
  action: "Konsultasi Gratis",
  overview: {
    title: "Design yang Berfokus pada User Experience",
    paragraphs: [
      "Great product dimulai dengan great design. UPSENSE menyediakan layanan product design yang komprehensif, mulai dari user research, information architecture, wireframing, prototyping, hingga visual design yang polished.",
      "Tim product designer kami menggunakan pendekatan design thinking dan user-centered design untuk memastikan setiap keputusan design didukung oleh data dan insights tentang user behavior. Kami bekerja dengan tools modern seperti Figma, Adobe XD, dan Sketch untuk menciptakan design yang pixel-perfect dan ready untuk development.",
      "Baik Anda memerlukan redesign untuk produk existing atau design dari scratch untuk produk baru, kami siap membantu menciptakan interface yang intuitive, accessible, dan delightful untuk end users Anda."
    ]
  },
  chapters: [],
  capabilities: [
    {
      title: "Proses Design Kami",
      items: [
        {
          title: "User Research",
          text: "Riset mendalam tentang kebutuhan user untuk memastikan produk yang relevan dan bermanfaat."
        },
        {
          title: "Wireframing & Prototyping",
          text: "Prototype interaktif untuk validasi konsep sebelum masuk ke tahap development."
        },
        {
          title: "Visual Design",
          text: "Desain visual yang menarik, konsisten, dan aligned dengan brand identity perusahaan."
        },
        {
          title: "Usability Testing",
          text: "Testing dengan real users untuk memastikan produk mudah digunakan dan intuitif."
        }
      ]
    },
    {
      title: "Layanan Product Design Kami",
      items: [
        {
          title: "User Research & Personas",
          text: "Riset mendalam tentang user behavior dan pembuatan personas untuk informed design decisions"
        },
        {
          title: "Information Architecture",
          text: "Struktur informasi yang intuitif untuk navigasi yang mudah dan user-friendly"
        },
        {
          title: "Wireframing & Prototyping",
          text: "Prototype interaktif untuk validasi konsep dan testing sebelum development"
        },
        {
          title: "UI Visual Design",
          text: "Desain visual yang menarik, modern, dan aligned dengan brand identity"
        },
        {
          title: "Design System Development",
          text: "Komponen design system yang konsisten untuk skalabilitas dan efisiensi"
        },
        {
          title: "Usability Testing",
          text: "Testing dengan real users untuk memastikan produk mudah digunakan dan intuitif"
        },
        {
          title: "Responsive Web Design",
          text: "Design yang optimal untuk semua device dari mobile hingga desktop"
        },
        {
          title: "Design Handoff & Documentation",
          text: "Dokumentasi lengkap dan handoff yang smooth untuk developer team"
        }
      ]
    }
  ]
};

export default function ProductDesignPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/product-design/" schemaDescription={metadata.description} />;
}
