import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['cloud-devops'],
  description: "Layanan cloud migration, infrastructure as code, CI/CD pipeline, dan DevOps consulting. Optimasi infrastruktur untuk performance dan scalability maksimal.",
  keywords: "cloud services, devops, cloud migration, AWS, Google Cloud, Azure, CI/CD, infrastructure automation, kubernetes, docker",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: "https://upsense.co.id/services/cloud-devops"
  },
  openGraph: {
    title: SITE_TITLES.servicesBySlug['cloud-devops'],
    description: "Layanan cloud migration dan DevOps untuk optimasi infrastruktur aplikasi Anda.",
    url: "https://upsense.co.id/services/cloud-devops",
    type: "website",
  },
};

const service = {
  name: "Cloud & DevOps",
  title: "Cloud & DevOps",
  description: "Optimasi infrastruktur cloud dan implementasi DevOps untuk deployment yang lebih cepat dan reliable. AWS, Google Cloud, Azure, CI/CD pipeline, dan container orchestration.",
  image: {
    src: "/services/hero-1200.webp",
    alt: "Ilustrasi layanan pengembangan software UPSENSE"
  },
  action: "Konsultasi Gratis",
  overview: {
    title: "Transformasi Infrastruktur Digital Anda",
    paragraphs: [
      "Cloud computing dan DevOps telah mengubah cara perusahaan mengelola infrastruktur IT mereka. UPSENSE membantu perusahaan dalam journey transformasi digital ini dengan layanan cloud migration, infrastructure automation, dan implementasi DevOps practices.",
      "Kami memiliki expertise dalam berbagai platform cloud seperti AWS (Amazon Web Services), Google Cloud Platform (GCP), dan Microsoft Azure. Tim DevOps engineer kami berpengalaman dalam containerization (Docker, Kubernetes), CI/CD tools (Jenkins, GitLab CI, GitHub Actions), dan infrastructure as code (Terraform, CloudFormation).",
      "Dengan pendekatan DevOps yang matang, kami membantu perusahaan mencapai faster time-to-market, improved collaboration antara development dan operations team, serta higher reliability dari aplikasi yang di-deploy."
    ]
  },
  chapters: [],
  capabilities: [
    {
      title: "Layanan Kami",
      items: [
        {
          title: "Cloud Migration",
          text: "Migrasi aplikasi ke cloud dengan strategi yang tepat untuk meminimalkan downtime dan risiko."
        },
        {
          title: "CI/CD Pipeline",
          text: "Otomasi deployment dengan continuous integration dan continuous delivery untuk development yang efisien."
        },
        {
          title: "Infrastructure as Code",
          text: "Pengelolaan infrastruktur dengan code untuk konsistensi, version control, dan repeatability."
        },
        {
          title: "Security & Monitoring",
          text: "Implementasi security best practices dan monitoring 24/7 untuk uptime maksimal."
        }
      ]
    },
    {
      title: "Teknologi & Platform yang Kami Kuasai",
      items: [
        {
          title: "AWS (Amazon Web Services)",
          text: "Platform cloud computing dengan layanan lengkap untuk hosting, storage, dan computing"
        },
        {
          title: "Google Cloud Platform (GCP)",
          text: "Infrastruktur cloud Google dengan AI/ML capabilities dan global network"
        },
        {
          title: "Microsoft Azure",
          text: "Cloud platform Microsoft dengan integrasi enterprise tools dan hybrid cloud"
        },
        {
          title: "Docker & Kubernetes",
          text: "Containerization dan orchestration untuk deployment aplikasi yang scalable"
        },
        {
          title: "Jenkins, GitLab CI, GitHub Actions",
          text: "CI/CD automation tools untuk streamline deployment pipeline"
        },
        {
          title: "Terraform & Infrastructure as Code",
          text: "Automasi provisioning infrastruktur dengan code untuk konsistensi dan repeatability"
        },
        {
          title: "Monitoring: Prometheus, Grafana, New Relic",
          text: "Monitoring dan observability tools untuk tracking performa dan uptime"
        },
        {
          title: "Container Orchestration & Microservices",
          text: "Arsitektur microservices dengan container orchestration untuk scalability"
        }
      ]
    }
  ]
};

export default function CloudDevOpsPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/cloud-devops/" schemaDescription={metadata.description} />;
}
