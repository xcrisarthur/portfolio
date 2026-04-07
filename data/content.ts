const PLACEHOLDER_IMG = "https://picsum.photos";

const img = (w: number, h: number, seed: string) =>
  `${PLACEHOLDER_IMG}/${w}/${h}?random=${encodeURIComponent(seed)}`;

export const siteConfig = {
  name: "Cristianto Tri Arthurito",
  title: "IT",
  company: "PT Massindo Karya Prima - Currently Working",
  tagline: "Technical Support · Programming · Networking & Cybersecurity",
  bio: "Halo, saya Cristianto Tri Arthurito, biasa dipanggil Arthur. Saya adalah lulusan Sarjana Teknik Informatika dari Universitas Kristen Maranatha dengan predikat cumlaude (IPK 3,67). Memiliki minat besar dalam pemrograman dan pengembangan web, saya adalah pribadi yang adaptif dan selalu antusias mengeksplorasi teknologi terbaru. Pengalaman profesional saya mencakup peran sebagai IT Support, Full Stack Developer, hingga simulasi penetration testing.",
  email: "xcrisarthur@gmail.com",
  phone: "+62 812 3456 7890",
  location: "Jakarta, Indonesia",
  instagram: "https://instagram.com/cristianto",
  linkedin: "https://linkedin.com/in/cristianto-tri-arthurito",
  profileImage: "/images/photodiri1.png",
};

export const experiences = [
  {
    id: "1",
    company: "PT Massindo Karya Prima",
    role: "Staff IT -> Programmer, Network Engineer, & Technical Support",
    period: "Oct2025 – Sekarang",
    description:
      "Sebagai IT Staff di PT Massindo Karya Prima, saya berperan sebagai jembatan antara teknologi dan efisiensi bisnis. Saya memiliki tanggung jawab lintas fungsi yang mencakup pengembangan fitur website internal sebagai Programmer, hingga pengelolaan jaringan berskala luas sebagai Network Engineer. Salah satu pencapaian utama saya adalah melakukan modernisasi infrastruktur melalui migrasi sistem ke MikroTik untuk menciptakan jaringan yang lebih tangguh dengan failover otomatis. Selain itu, saya sangat bersemangat dalam mendorong digitalisasi di area manufaktur, mengubah proses bisnis konvensional menjadi solusi digital yang lebih produktif. Bagi saya, memberikan dukungan teknis terbaik bagi pengguna adalah kunci utama kelancaran operasional perusahaan setiap harinya.",
    images: ["/images/mkp1.jpg", "/images/mkp2.jpg"],
  },
  {
    id: "2",
    company: "PT. Yakin Sukses Indonesia",
    role: "Staff IT -> Programmer & Technical Support",
    period: "Feb 2025 – Mei 2025",
    description:
      "Sebagai Staf TI, fokus utama saya adalah mengembangkan dan mengoptimalkan sistem yang relevan dengan kebutuhan perusahaan guna memastikan operasional antar departemen berjalan efisien. Saya bekerja sama dengan para pemangku kepentingan untuk merancang serta mengimplementasikan solusi perangkat lunak yang mampu meningkatkan produktivitas bisnis. Selain aspek pengembangan, saya bertanggung jawab penuh atas pemeliharaan infrastruktur TI dan perangkat elektronik perusahaan. Hal ini mencakup instalasi, konfigurasi, hingga pemecahan masalah perangkat keras dan lunak secara preventif. Komitmen saya adalah memastikan seluruh sistem berjalan aman dengan performa maksimal dan waktu henti (downtime) yang minimal.",
    images: ["/images/ysi1.jpg", "/images/ysi2.jpg"],
  },
  {
    id: "3",
    company: "Red Team Cyberwolves Academy #5",
    role: "Trainee Bootcamp (Red Team)",
    period: "Apr 2025 – Jun 2025",
    description:
      "Selama dua bulan di Cyberwolves Academy #5, saya mendalami dunia offensive security melalui simulasi serangan yang komprehensif. Saya mengasah kemampuan teknis dalam melakukan pengujian penetrasi pada aplikasi web dan Android, serta terbiasa bekerja di lingkungan Hacktrace Ranges. Dengan penguasaan tools seperti Nmap dan Metasploit, ditambah kemampuan scripting Python/Bash, saya belajar untuk tidak hanya menemukan celah keamanan, tetapi juga mendokumentasikannya menjadi laporan profesional yang bernilai bagi keamanan infrastruktur TI.",
    images: ["/images/cysec1.jpg"],
  },
  {
    id: "4",
    company: "PT. Solusi Tiga Selaras",
    role: "Full Stack Developer (Magang)",
    period: "Nov 2024 – Jan 2025",
    description:
      "Selama 3 bulan magang sebagai Full Stack Developer di PT Solusi Tiga Selaras, saya mendapatkan kesempatan berharga untuk menangani proyek-proyek strategis berskala nasional, seperti sistem manajemen kredit Adira Finance dan platform B2B Eiger. Saya fokus pada pengembangan aplikasi modern menggunakan tech stack Next.js dan Laravel. Selain membangun fitur, saya juga mendalami optimasi infrastruktur mulai dari manajemen database PostgreSQL, implementasi Redis untuk performa maksimal, hingga pengamanan data sensitif menggunakan JWT/OAuth2. Kolaborasi aktif dengan tim UI/UX dan penggunaan ELK Stack untuk monitoring sistem memberikan saya pemahaman mendalam tentang bagaimana membangun produk digital yang aman, stabil, dan berorientasi pada pengguna.",
    images: [img(900, 600, "exp4a"), img(900, 600, "exp4b")],
  },
  {
    id: "5",
    company: "Universitas Kristen Maranatha",
    role: "Information Technology Support Role",
    period: "Jul 2022 – Jan 2025",
    description:
      "Selama lebih dari dua setengah tahun mengabdi sebagai IT Support di Universitas Kristen Maranatha, saya belajar bahwa teknologi yang baik adalah teknologi yang selalu siap sedia. Saya bertanggung jawab penuh menjaga stabilitas infrastruktur laboratorium komputer agar 40+ unit PC selalu dalam kondisi prima untuk digunakan praktikum. Saya sangat menikmati peran dalam membantu rekan mahasiswa dan dosen dalam mengatasi kendala teknis pada berbagai tools pemrograman. Bagi saya, memastikan lingkungan belajar digital—mulai dari database hingga konfigurasi jaringan—berjalan tanpa hambatan adalah prioritas utama untuk mendukung keberhasilan proses belajar-mengajar di kampus.",
    images: ["/images/staflab1.jpg"],
  },
  {
    id: "6",
    company: "WIT (Startup Company in Bandung)",
    role: "Web Developer",
    period: "Sep 2023 – Jun 2024",
    description:
      "Selama 1 tahun 1 bulan di WIT, saya berkesempatan untuk mendalami ekosistem startup dengan membangun fondasi sistem internal perusahaan. Saya fokus pada pengembangan modul HRIS dan manajemen inventaris menggunakan Laravel, di mana saya tidak hanya sekadar menulis kode, tetapi juga memastikan sistem tersebut siap menghadapi pertumbuhan data. Saya menerapkan optimasi tingkat lanjut seperti Redis dan task scheduling untuk menjamin aplikasi tetap ringan. Melalui kolaborasi erat dengan departemen HR dan GA, saya berhasil mendigitalisasi proses bisnis yang sebelumnya manual menjadi sistem yang lebih transparan dan efisien. Pengalaman ini membentuk pola pikir saya untuk selalu menghadirkan solusi teknologi yang tepat guna dan berorientasi pada kemudahan pengguna.",
    images: ["/images/wit1.jpg"],
  },
  {
    id: "7",
    company: "SEMAFIT (Fakultas Teknologi Informasi), Universitas Kristen Maranatha",
    role: "Anggota Divisi Akademik",
    period: "Feb 2023 – Sep 2023",
    description:
      "Selama masa jabatan saya di Divisi Akademik SEMAFIT, saya berfokus pada pengembangan ekosistem belajar yang dinamis bagi rekan-rekan mahasiswa Teknologi Informasi. Saya aktif mengoordinasikan berbagai seminar dan pelatihan teknis yang dirancang untuk menjembatani celah antara teori akademis dan kebutuhan industri terkini. Selain itu, saya berperan dalam membangun relasi dengan para profesional di bidang IT untuk hadir dan menginspirasi mahasiswa melalui sesi berbagi pengalaman. Melalui penyelenggaraan berbagai kontes akademis, saya juga berupaya memotivasi anggota untuk terus mengasah kemampuan teknis mereka sehingga siap menghadapi tantangan di arena yang lebih luas.",
    images: ["/images/senat1.jpg"],
  },
  {
    id: "8",
    company: "Universitas Kristen Maranatha",
    role: "Asisten Dosen (Web Dasar)",
    period: "Sep 2022 – Jan 2023",
    description:
      "Menjadi Asisten Dosen untuk mata kuliah Pemrograman Web Dasar di Universitas Kristen Maranatha adalah pengalaman yang sangat berkesan bagi saya. Saya tidak hanya berbagi ilmu teknis, tetapi juga belajar bagaimana menyampaikan konsep kompleks dengan cara yang mudah dipahami oleh rekan-rekan mahasiswa.Fokus utama saya adalah membantu mahasiswa yang mengalami kesulitan melalui pendekatan personal dan umpan balik yang membangun. Dengan berkolaborasi bersama dosen pengampu dalam mengembangkan materi yang interaktif, saya berusaha menciptakan lingkungan belajar yang suportif agar setiap mahasiswa dapat membangun pondasi yang kuat dalam dunia pengembangan web.",
    images: ["/images/asdos1.jpg"],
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
    name: "Ultra Trail Run BRODER 50KM",
    type: "run" as const,
    distance: "Ultra · Trail run",
    date: "October 2025",
    result: "Finisher · Konsisten latihan",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    images: ["/images/broder1.jpg", "/images/broder2.jpg", "/images/broder3.jpg"],
  },
  {
    id: "hiking",
    name: "Hiking",
    type: "hiking" as const,
    distance: "Day hike & multi-day",
    date: "Contoh: 2024–2025",
    result: "Menikmati pemandangan + latihan stamina",
    description:
      "Mendaki gunung dan menikmati pemandangan alam. Beberapa gunung yang pernah didaki: Gede, Pangrango, Semeru, dan Rinjani.",
    images: ["/images/hiking1.jpg", "/images/hiking2.jpg", "/images/hiking3.jpg"],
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
    images: ["/images/rec1.JPG", "/images/rec2.JPG", "/images/rec3.jpg"],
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
