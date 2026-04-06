const PLACEHOLDER_IMG = "https://picsum.photos";

const img = (w: number, h: number, seed: string) =>
  `${PLACEHOLDER_IMG}/${w}/${h}?random=${encodeURIComponent(seed)}`;

export const siteConfig = {
  name: "Cristianto Tri Arthurito",
  title: "IT",
  company: "PT Massindo Karya Prima - Currently Working",
  tagline: "Technical Support · Programming · Networking & Cybersecurity",
  bio: "Nama Saya Cristianto Tri Arthurito. Panggilan saya Cris atau Arthur. Saya lulusan S1 Teknik Informatika dari Universitas Kristen Maranatha dengan IPK 3.67 (predikat cumlaude). Sangat menyukai pemrograman dan pengembangan web, aktif mengeksplorasi teknologi terbaru, serta memiliki kemampuan adaptasi dan rasa ingin tahu tinggi. Pengalaman saya mencakup IT support, full stack development, hingga simulasi red team & penetration testing.",
  email: "xcrisarthur@gmail.com",
  phone: "+62 812 3456 7890",
  location: "Jakarta, Indonesia",
  instagram: "https://instagram.com/cristianto",
  linkedin: "https://linkedin.com/in/cristianto-tri-arthurito",
  profileImage: img(400, 400, "profile"),
};

export const experiences = [
  {
    id: "1",
    company: "PT Massindo Karya Prima",
    role: "Staff IT -> Programmer, Network Engineer, & Technical Support",
    period: "Oct2025 – Sekarang",
    description:
      "Mengelola infrastruktur IT perusahaan, support pengguna internal, pemeliharaan jaringan, serta membantu pengembangan sistem pendukung operasional. Terlibat dalam perbaikan proses, dokumentasi, dan upaya peningkatan efisiensi layanan IT. Saya juga bertanggung jawab untuk memelihara dan mengelola perangkat elektronik dan infrastruktur TI perusahaan. Hal ini termasuk mengawasi instalasi, konfigurasi, dan pemecahan masalah perangkat keras dan perangkat lunak, memastikan semuanya berjalan secara efisien dan aman. Peran saya juga melibatkan pembaruan rutin dan pemeliharaan preventif untuk meminimalkan waktu henti dan memaksimalkan kinerja. ",
    images: [img(900, 600, "exp1a"), img(900, 600, "exp1b")],
  },
  {
    id: "2",
    company: "PT. Yakin Sukses Indonesia",
    role: "Staff IT -> Programmer & Technical Support",
    period: "Feb 2025 – Mei 2025",
    description:
      "Berperan sebagai anggota Staf TI untuk pengembangan dan peningkatan sistem sesuai kebutuhan perusahaan. Mendukung implementasi solusi perangkat lunak, serta memelihara dan mengelola infrastruktur TI (instalasi, konfigurasi, troubleshooting) dengan pemeliharaan preventif untuk meminimalkan waktu henti. Saya juga bertanggung jawab untuk memelihara dan mengelola perangkat elektronik dan infrastruktur TI perusahaan. Hal ini termasuk mengawasi instalasi, konfigurasi, dan pemecahan masalah perangkat keras dan perangkat lunak, memastikan semuanya berjalan secara efisien dan aman. Peran saya juga melibatkan pembaruan rutin dan pemeliharaan preventif untuk meminimalkan waktu henti dan memaksimalkan kinerja. ",
    images: [img(900, 600, "exp2a"), img(900, 600, "exp2b")],
  },
  {
    id: "3",
    company: "Red Team Cyberwolves Academy #5",
    role: "Trainee Bootcamp (Red Team)",
    period: "Apr 2025 – Jun 2025",
    description:
      "Mengikuti pelatihan intensif simulasi serangan nyata mencakup OSINT, scanning, exploitation, dan post-exploitation. Terlibat dalam praktik penetration testing terhadap website dan aplikasi Android, latihan Nmap/Metasploit, scripting (Python/Bash), serta penulisan laporan keamanan profesional.",
    images: [img(900, 600, "exp3a"), img(900, 600, "exp3b")],
  },
  {
    id: "4",
    company: "PT. Solusi Tiga Selaras",
    role: "Full Stack Developer (Magang)",
    period: "Nov 2024 – Jan 2025",
    description:
      "Mengembangkan layanan mikro dengan Next.js (frontend) dan Laravel (backend) untuk skalabilitas & keamanan sistem. Membangun situs profil berbasis WordPress Headless CMS dan Next.js, menerapkan SEO. Merancang arsitektur basis data PostgreSQL, optimasi kueri & pengindeksan, serta caching Redis. Mengimplementasikan autentikasi/otorisasi (JWT & OAuth2) serta logging/monitoring ELK Stack, dengan kolaborasi UI/UX menggunakan TailwindCSS dan Material-UI. ",
    images: [img(900, 600, "exp4a"), img(900, 600, "exp4b")],
  },
  {
    id: "5",
    company: "Universitas Kristen Maranatha",
    role: "Information Technology Support Role",
    period: "Jul 2022 – Jan 2025",
    description:
      "Mengelola infrastruktur TI laboratorium komputer: pemeliharaan perangkat keras, instalasi perangkat lunak, dan troubleshooting sistem operasi untuk memastikan 40+ komputer berfungsi optimal. Memberikan dukungan teknis kepada mahasiswa/dosen (Visual Studio, Eclipse, MySQL, tools pemrograman). Menyiapkan lingkungan pengembangan sesuai kurikulum dan menjalankan monitoring serta backup berkala.",
    images: [img(900, 600, "exp5a"), img(900, 600, "exp5b")],
  },
  {
    id: "6",
    company: "WIT (Startup Company in Bandung)",
    role: "Web Developer",
    period: "Sep 2023 – Jun 2024",
    description:
      "Membangun sistem layanan mikro internal dengan Laravel (backend & frontend), termasuk modul HRIS (absensi, cuti, data karyawan) dan sistem inventaris terintegrasi. Mengembangkan REST API scalable/reusable, autentikasi JWT, antarmuka responsif, optimasi performa via Redis caching, antrian proses latar belakang, dan lazy loading. Menerapkan clean code (Repository Pattern, Service Layer), code review, unit testing, serta kolaborasi dengan HR & General Affair.",
    images: [img(900, 600, "exp6a"), img(900, 600, "exp6b")],
  },
  {
    id: "7",
    company: "SEMAFIT (Fakultas Teknologi Informasi), Universitas Kristen Maranatha",
    role: "Anggota Divisi Akademik",
    period: "Feb 2023 – Sep 2023",
    description:
      "Mengkoordinasikan acara pendidikan (seminar, lokakarya, pelatihan) untuk meningkatkan pemahaman akademis & teknis di bidang Teknologi Informasi. Mengundang ahli/profesional sebagai pembicara serta mengadakan kontes/kompetisi akademis untuk memotivasi anggota.",
    images: [img(900, 600, "exp7a"), img(900, 600, "exp7b")],
  },
  {
    id: "8",
    company: "Universitas Kristen Maranatha",
    role: "Asisten Dosen (Web Dasar)",
    period: "Sep 2022 – Jan 2023",
    description:
      "Berperan sebagai asisten dosen untuk mata kuliah web dasar: membantu mahasiswa yang menghadapi kesulitan, mengembangkan materi tambahan dan kegiatan interaktif, serta memberikan konsultasi dan umpan balik konstruktif untuk memperkuat pemahaman konsep.",
    images: [img(900, 600, "exp8a"), img(900, 600, "exp8b")],
  },
];

export const achievements = [
  {
    id: "1",
    title: "3rd Place Web Design Competition",
    year: "2021",
    description:
      "Meraih peringkat 3 dalam Web Design Competition tingkat universitas (Universitas Atma Jaya Yogyakarta).",
    images: [img(1000, 700, "ach1a"), img(1000, 700, "ach1b")],
  },
  {
    id: "2",
    title: "Finalist Web Design Competition",
    year: "2022",
    description:
      "Menjadi finalis Web Design Competition tingkat universitas (Universitas Atma Jaya Yogyakarta).",
    images: [img(1000, 700, "ach2a"), img(1000, 700, "ach2b")],
  },
  {
    id: "3",
    title: "1st Runner Up Web Development",
    year: "2023",
    description:
      "Meraih 1st Runner Up Web Development (Universitas Kristen Satwa Wacana).",
    images: [img(1000, 700, "ach3a"), img(1000, 700, "ach3b")],
  },
  {
    id: "4",
    title: "1st Place Web Development",
    year: "2024",
    description:
      "Meraih 1st Place Web Development (Satwa Wacana Christian University).",
    images: [img(1000, 700, "ach4a"), img(1000, 700, "ach4b")],
  },
  {
    id: "5",
    title: "MikroTik Certified Network Associate",
    year: "2023 – 2026",
    description:
      "Lisensi/sertifikasi MikroTik Certified Network Associate.",
    images: [img(1000, 700, "ach5a"), img(1000, 700, "ach5b")],
  },
];

// Repurposed from the original "Prestasi Lari" section:
// now it's "Hobi" and includes multi-image cards (running, PB history, trail, hiking, swimming, etc.)
export const runningEvents = [
  {
    id: "run",
    name: "Lari: Ultra & Marathon",
    type: "run" as const,
    distance: "Ultra marathon · Road run",
    date: "Contoh: 2024",
    result: "Finisher (contoh) · Konsisten latihan",
    description:
      "Fokus membangun endurance, pacing, dan mental untuk menghadapi rute menantang, baik road maupun ultra.",
    images: [img(900, 600, "run1a"), img(900, 600, "run1b"), img(900, 600, "run1c")],
  },
  {
    id: "pb",
    name: "History Personal Best Lari",
    type: "pb" as const,
    distance: "PB Road/Trail",
    date: "Update berkala",
    result: "PB 10K/21K/42K/50K (contoh)",
    description:
      "Catatan progres personal best—menjadi acuan strategi latihan, recovery, dan evaluasi teknik.",
    images: [img(900, 600, "pb1a"), img(900, 600, "pb1b"), img(900, 600, "pb1c")],
  },
  {
    id: "trail",
    name: "Trail Run",
    type: "trail" as const,
    distance: "15K–25K",
    date: "Contoh: 2023–2024",
    result: "Finisher (contoh) · Nikmati medan alam",
    description:
      "Latihan menghadapi tanjakan, turunan, dan permukaan tidak rata untuk memperkuat stabilitas kaki dan core.",
    images: [img(900, 600, "trail1a"), img(900, 600, "trail1b"), img(900, 600, "trail1c")],
  },
  {
    id: "hiking",
    name: "Hiking",
    type: "hiking" as const,
    distance: "Day hike & multi-day",
    date: "Contoh: 2023–2024",
    result: "Menikmati pemandangan + latihan stamina",
    description:
      "Mendaki gunung dan menikmati pemandangan alam. Beberapa gunung yang pernah didaki: Gede, Pangrango, Semeru, dan Rinjani.",
    images: [img(900, 600, "hike1a"), img(900, 600, "hike1b"), img(900, 600, "hike1c")],
  },
  {
    id: "swim",
    name: "Renang & Recovery",
    type: "swim" as const,
    distance: "Endurance",
    date: "Rutin (contoh)",
    result: "Mendukung recovery & kebugaran",
    description:
      "Renang menjadi bagian recovery untuk menjaga kebugaran serta melatih stamina tanpa menambah beban impact berlebih.",
    images: [img(900, 600, "swim1a"), img(900, 600, "swim1b"), img(900, 600, "swim1c")],
  },
  {
    id: "recovery",
    name: "Recovery & Mobility",
    type: "recovery" as const,
    distance: "Stretching · Strength balancing",
    date: "Mingguan (contoh)",
    result: "Lebih siap untuk latihan berikutnya",
    description:
      "Menyeimbangkan kekuatan otot, mobilitas, dan fleksibilitas agar performa lari tetap stabil dan terhindar dari overuse.",
    images: [img(900, 600, "rec1a"), img(900, 600, "rec1b"), img(900, 600, "rec1c")],
  },
];

// Keep a separate "Hobbies" section for non-running (Gym only),
// per instruction: remove Hiking from the separate Hobbies cards.
export const hobbies = [
  {
    id: "gym",
    name: "Gym",
    description:
      "Latihan kekuatan dan kebugaran rutin 3–4 kali seminggu. Fokus pada strength training dan conditioning untuk mendukung performa lari.",
    icon: "dumbbell",
    image: img(500, 360, "gym1"),
  },
];

export const skills = [
  { id: "1", name: "IT Technical Support", category: "IT" },
  { id: "2", name: "Troubleshooting", category: "IT" },
  { id: "3", name: "Web Development", category: "IT" },
  { id: "4", name: "Frontend (HTML/CSS/JS)", category: "IT" },
  { id: "5", name: "Backend (PHP/Laravel)", category: "IT" },
  { id: "6", name: "REST API & Integration", category: "IT" },
  { id: "7", name: "Authentication (JWT/OAuth)", category: "IT" },
  { id: "8", name: "Database (MySQL, MSSQL)", category: "IT" },
  { id: "9", name: "SQL & Query Optimization", category: "IT" },
  { id: "10", name: "WordPress CMS (Headless)", category: "IT" },
  { id: "11", name: "ERP Software", category: "IT" },
  { id: "12", name: "Git & Version Control", category: "IT" },
  { id: "13", name: "Penetration Testing", category: "IT" },
  { id: "14", name: "Red Team Simulation", category: "IT" },
  { id: "15", name: "Nmap & Metasploit", category: "IT" },
  { id: "16", name: "OSINT (Shodan/Whois/Dorking)", category: "IT" },
  { id: "17", name: "DNS Enumeration", category: "IT" },
  { id: "18", name: "Post-Exploitation & PrivEsc", category: "IT" },
  { id: "19", name: "Scripting & Automation (Python/Bash)", category: "IT" },
  { id: "20", name: "Security Tooling (Kali/Burp/Wireshark)", category: "IT" },
  { id: "21", name: "John the Ripper", category: "IT" },
  { id: "22", name: "Security Reporting & Risk Analysis", category: "IT" },
  { id: "23", name: "Problem Solving", category: "Soft" },
  { id: "24", name: "Komunikasi Efektif", category: "Soft" },
  { id: "25", name: "Kerja Sama Tim", category: "Soft" },
  { id: "26", name: "Manajemen Waktu", category: "Soft" },
  { id: "27", name: "Adaptabilitas", category: "Soft" },
  { id: "28", name: "Etika Profesional & Tanggung Jawab", category: "Soft" },
  { id: "29", name: "Belajar Mandiri (Continuous Learning)", category: "Soft" },
];
