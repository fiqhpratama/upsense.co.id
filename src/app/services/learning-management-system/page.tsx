import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['learning-management-system'],
  description: 'Platform LMS untuk mengelola learning path, materi, assessment, sertifikasi, dan laporan kompetensi organisasi.',
  alternates: { canonical: 'https://upsense.co.id/services/learning-management-system/' },
};

const service = {
  name: "Learning Management System",
  title: "Learning Management System",
  description: "Jadikan pengembangan kompetensi lebih terarah, terukur, dan mudah dikelola melalui satu platform pembelajaran perusahaan.",
  image: {
    src: "/home/lms.webp",
    alt: "Tampilan Learning Management System"
  },
  action: "Konsultasikan Kebutuhan Anda",
  overview: {
    label: "Penjelasan",
    title: "Pembelajaran yang terhubung dengan tujuan bisnis.",
    paragraphs: [
      "Learning Management System dari UPSENSE membantu perusahaan menyusun, menyampaikan, dan mengevaluasi program pembelajaran secara konsisten. Setiap pelatihan memiliki jalur, target, dan rekam jejak yang jelas sehingga pengembangan SDM dapat dipantau sebagai bagian dari strategi organisasi."
    ]
  },
  label: "Enterprise Learning Solution",
  chapters: [
    {
      label: "Ringkasan Solusi",
      title: "Dari materi hingga kompetensi, dalam satu alur.",
      items: [
        {
          title: "Design",
          text: "Menyusun struktur program, learning path, dan target kompetensi."
        },
        {
          title: "Deliver",
          text: "Menyediakan materi dan pengalaman belajar yang mudah diakses peserta."
        },
        {
          title: "Measure",
          text: "Mengukur progres, assessment, dan dampak program bagi organisasi."
        }
      ]
    },
    {
      label: "Mengapa harus Learning Management System?",
      title: "Karena kemampuan tim harus tumbuh secepat bisnis bergerak.",
      items: [
        {
          text: "Menyatukan materi, pelatihan, dan rekam pembelajaran yang sebelumnya tersebar."
        },
        {
          text: "Memudahkan manajer melihat kesiapan dan perkembangan kompetensi tim."
        },
        {
          text: "Membangun standar pelatihan yang konsisten lintas divisi dan lokasi."
        },
        {
          text: "Menyediakan data pembelajaran untuk keputusan pengembangan SDM yang lebih akurat."
        }
      ]
    }
  ],
  capabilities: [
    {
      label: "Fitur Utama",
      title: "Learning operations, made measurable.",
      items: [
        {
          title: "Learning Paths",
          text: "Jalur pembelajaran terstruktur berdasarkan jabatan, kompetensi, dan kebutuhan pengembangan karyawan."
        },
        {
          title: "Content Management",
          text: "Kelola modul, video, dokumen, dan materi pembelajaran dalam satu platform yang mudah diakses."
        },
        {
          title: "Assessment",
          text: "Evaluasi pemahaman melalui kuis, ujian, dan penilaian yang dapat disesuaikan dengan program Anda."
        },
        {
          title: "Certification",
          text: "Terbitkan dan pantau sertifikasi pelatihan untuk menjaga standar kompetensi tim."
        },
        {
          title: "Progress Reporting",
          text: "Pantau completion rate, hasil assessment, dan perkembangan kompetensi melalui dashboard yang jelas."
        },
        {
          title: "Role-based Access",
          text: "Akses peserta, trainer, manager, dan administrator diatur sesuai peran dan tanggung jawab."
        }
      ]
    }
  ],
  contact: {
    title: "Siap membangun budaya belajar yang terukur?",
    text: "Mari bahas program pembelajaran, kompetensi prioritas, dan pengalaman pengguna yang tepat untuk tim Anda.",
    action: "Hubungi UPSENSE"
  },
  serviceType: [
    "Learning Management System",
    "Corporate Training Platform",
    "Competency Management"
  ],
  schemaDescription: "Platform pembelajaran perusahaan untuk mengelola learning path, materi, assessment, sertifikasi, dan laporan kompetensi."
};

export default function LearningManagementSystemPage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/learning-management-system/" schemaDescription={metadata.description} />;
}
