# Portofolio — Cristianto Tri Arthurito

Website portofolio satu halaman dengan tema IT, alam (trail/road run), dan gym. Dibangun dengan Next.js 14, Tailwind CSS, dan Framer Motion.

## Fitur

- **Hero** dengan efek parallax
- **Tentang** — profil dan PT Massindo Karya Prima
- **Pengalaman** — kerja & magang
- **Prestasi** — daftar prestasi + galeri foto (lightbox)
- **Lari** — ultra marathon, marathon, trail & road run
- **Hobi** — hiking, gym, trail running
- **Skills** — kompetensi IT dan soft skill
- **Kontak** — email, telepon, Instagram, LinkedIn
- **SEO** — meta tags, JSON-LD, sitemap, robots.txt

## Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Mengganti Konten

Edit file `data/content.ts` untuk mengubah:

- Profil, bio, kontak, link Instagram & LinkedIn
- Pengalaman kerja dan magang
- Prestasi dan foto (ganti URL gambar atau gunakan `/public/images/`)
- Event lari, hobi, dan skills

Untuk foto sendiri, simpan di `public/images/` dan ubah path di `content.ts` (mis. `/images/profile.jpg`).

## SEO

- Set `NEXT_PUBLIC_SITE_URL` di environment untuk URL production (sitemap, canonical, Open Graph, JSON-LD, `llms.txt`).
- Setelah deploy: daftarkan properti di [Google Search Console](https://search.google.com/search-console), kirim sitemap `https://domain-anda/sitemap.xml`, dan minta indeks untuk halaman utama bila perlu.
- Endpoint **`/llms.txt`**: ringkasan teks untuk crawler/LLM (bio, kontak, daftar skill). `robots.txt` mengizinkan crawler umum termasuk bot AI yang menghormati robots (mis. Googlebot, Google-Extended, GPTBot, ClaudeBot, dll.).
