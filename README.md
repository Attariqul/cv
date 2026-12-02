# Nerium — Interactive Developer CV & Portfolio (Next.js)

Portofolio dan CV interaktif untuk **Nerium** (*Full-Stack Developer & Cybersecurity Builder*), dibangun menggunakan **Next.js 14 (App Router)**, **TypeScript**, dan **Tailwind CSS** dengan dukungan desktop, mobile, dan ekspor PDF/cetak A4 (`Download / Print CV`).

## Menjalankan Secara Lokal

> **Catatan Penyimpanan (Drive D:):** Proyek ini memakai `.npmrc` lokal (`cache=./.npm-cache`) agar cache npm tetap berada di drive `D:`.

```powershell
Set-Location "D:\laporan antigravity\projects\CV"
npm install
npm run dev
```

Buka `http://localhost:3006` di browser.

## Perintah Build & Cek Tipe

```powershell
npm run typecheck
npm run build
npm run start
```

## Kustomisasi Konten & Foto

- **Data profil, keahlian, layanan, proyek, dan kontak:** sunting `src/data/profile.ts`.
- **Foto/Avatar Hero:** ganti berkas `public/nerium-avatar.jpg` dengan foto Anda sendiri (format 1:1 atau 4:5 disarankan).
- **Ekspor PDF CV:** klik tombol **Download / Print CV** pada bagian **About Me** (halaman otomatis memakai layout cetak A4 bersih melalui `@media print` di `src/app/globals.css`).
