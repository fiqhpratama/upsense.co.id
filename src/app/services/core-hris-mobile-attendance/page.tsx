import type { Metadata } from 'next';
import { SITE_TITLES } from '@/lib/site-titles';
import ServiceDetail from '../service-detail';

export const metadata: Metadata = {
  title: SITE_TITLES.servicesBySlug['core-hris-mobile-attendance'],
  description: 'Core HR Information System dan mobile attendance untuk data karyawan, shift, leave, approval, dan kesiapan payroll.',
  alternates: { canonical: 'https://upsense.co.id/services/core-hris-mobile-attendance/' },
};

const service = {
  name: "Core HR Information System & Mobile Attendance",
  title: "Core HRIS & Mobile Attendance",
  description: "Satukan data karyawan, absensi, approval, dan visibilitas operasional HR dalam satu sistem yang siap mendukung pertumbuhan organisasi.",
  image: {
    src: "/home/hris.webp",
    alt: "Tampilan Core HRIS & Mobile Attendance"
  },
  action: "Konsultasikan Kebutuhan Anda",
  overview: {
    label: "Penjelasan",
    title: "Fondasi HR yang rapi untuk keputusan yang lebih cepat.",
    paragraphs: [
      "Core HR Information System & Mobile Attendance dari UPSENSE menyatukan data SDM dan aktivitas kehadiran ke dalam alur digital yang lebih konsisten. HR dan manajemen memperoleh data yang lebih siap digunakan, sementara karyawan mendapatkan pengalaman layanan HR yang lebih sederhana."
    ]
  },
  label: "Enterprise HR Solution",
  chapters: [
    {
      label: "Ringkasan Solusi",
      title: "Mengelola tenaga kerja tanpa data yang terpecah.",
      items: [
        {
          title: "Centralize",
          text: "Menyatukan data karyawan dan struktur organisasi sebagai fondasi operasional HR."
        },
        {
          title: "Automate",
          text: "Mendigitalkan attendance, shift, leave, dan approval untuk mengurangi pekerjaan administratif."
        },
        {
          title: "Analyze",
          text: "Menyediakan dashboard dan data payroll-ready untuk keputusan HR yang lebih terarah."
        }
      ]
    },
    {
      label: "Mengapa harus Core HRIS & Mobile Attendance?",
      title: "Karena data SDM yang jelas membuat operasi lebih siap bergerak.",
      items: [
        {
          text: "Mengurangi data karyawan dan absensi yang tersebar di banyak file atau aplikasi."
        },
        {
          text: "Mempercepat alur leave, shift, dan approval tanpa mengorbankan kontrol."
        },
        {
          text: "Meningkatkan akurasi data yang dibutuhkan untuk payroll dan pelaporan HR."
        },
        {
          text: "Memberi manajemen visibilitas yang lebih baik atas kesiapan tenaga kerja."
        }
      ]
    }
  ],
  capabilities: [
    {
      label: "Fitur Utama",
      title: "HR operations, made connected.",
      items: [
        {
          title: "Employee Master Data",
          text: "Satu sumber data karyawan untuk profil, jabatan, organisasi, dan riwayat kerja yang lebih akurat."
        },
        {
          title: "Mobile Attendance",
          text: "Pencatatan kehadiran yang praktis untuk tim lapangan maupun kantor, dengan visibilitas yang lebih baik."
        },
        {
          title: "Shift & Leave",
          text: "Kelola pola kerja, jadwal shift, cuti, dan izin melalui alur yang konsisten dan terdokumentasi."
        },
        {
          title: "Approval Workflow",
          text: "Persetujuan kehadiran, cuti, dan permintaan HR yang lebih cepat dengan jalur approval yang jelas."
        },
        {
          title: "Payroll-ready Data",
          text: "Data absensi dan komponen HR yang lebih rapi untuk mendukung proses payroll yang lebih akurat."
        },
        {
          title: "Role-based Access",
          text: "Perlindungan data HR melalui akses berbasis peran untuk karyawan, HR, manager, dan administrator."
        }
      ]
    }
  ],
  contact: {
    title: "Siap memperkuat fondasi operasional HR?",
    text: "Mari bahas proses HR, kebutuhan attendance, dan prioritas data yang paling relevan untuk organisasi Anda.",
    action: "Hubungi UPSENSE"
  },
  serviceType: [
    "Core HRIS",
    "Mobile Attendance System",
    "Human Resource Management System"
  ],
  schemaDescription: "Platform HRIS untuk employee master data, mobile attendance, shift, leave, approval, payroll-ready data, dan dashboard HR."
};

export default function CoreHrisMobileAttendancePage() {
  return <ServiceDetail service={service} url="https://upsense.co.id/services/core-hris-mobile-attendance/" schemaDescription={metadata.description} />;
}
