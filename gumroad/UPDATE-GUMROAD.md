# Update Gumroad Havenara — Instruksi untuk Tim Kreator

Dibuat Dadang, 16 Desember 2026. Dokumen ini untuk tim kreator yang mengurus
toko Gumroad **aquascape4** (penjual: Mazketir). Semua aset baru sudah disiapkan
Dadang di GitHub; tugas tim adalah mengunggahnya ke Gumroad.

## Ringkasan yang perlu di-update

Dua produk dashboard sudah diperbaiki demonya dan perlu disegarkan di Gumroad:

1. **ColdFleet — Cold-Chain Fleet Dashboard HTML Template** ($29)
   - Gumroad: https://aquascape4.gumroad.com/l/coldfleet-cold-chain-fleet-dashboard
   - Live demo: https://aquascapedepok.github.io/coldfleet/
2. **IndusERP — Industrial & Manufacturing ERP Dashboard Template** ($29)
   - Gumroad: https://aquascape4.gumroad.com/l/induserp-manufacturing-erp-dashboard
   - Live demo: https://aquascapedepok.github.io/indus-erp/

Perbaikan demo yang sudah tayang: rute GPS mengikuti koridor tol (bukan garis
lurus), grafik suhu realistis, badge OEE jujur, floorplan 14 mesin, kanban
penuh dengan tanggal segar. Cover lama ColdFleet terpotong di bagian bawah —
cover baru sudah dibuat dan tidak terpotong.

## Aset di GitHub (branch `assets/gumroad-covers`)

### ColdFleet
- Folder: https://github.com/aquascapedepok/coldfleet/tree/assets/gumroad-covers/gumroad
- `cover-coldfleet.png` — cover utama baru 1280×720
- `shots/` — 4 tangkapan layar untuk carousel (dashboard, fleet-tracking,
  tracking-portal, shipment-kanban)
- `video/` — video promo (vertikal untuk Threads/IG/TikTok, lanskap untuk Gumroad)
- `README.md` — instruksi rinci di repo

### IndusERP
- Folder: https://github.com/aquascapedepok/indus-erp/tree/assets/gumroad-covers/gumroad
- `cover-induserp.png` — cover utama baru 1280×720
- `shots/` — 3 tangkapan layar untuk carousel (OEE overview, machine-floorplan,
  production-orders)
- `video/` — video promo (vertikal + lanskap)
- `README.md` — instruksi rinci di repo

## Langkah update di Gumroad (per produk)

1. **Ganti cover utama** dengan `cover-*.png` dari GitHub (1280×720).
2. **Perbarui carousel**: urutan yang disarankan — cover baru, lalu tangkapan
   layar `shots/` sesuai urutan halaman demo. Hapus gambar lama yang terpotong.
3. **Perbarui file ZIP produk** dari branch `main` terbaru di GitHub repo
   masing-masing (demo sudah diperbaiki; ZIP lama berisi versi sebelum perbaikan).
   Sertakan folder demo HTML, starter Node.js, source SCSS, dan dokumentasi
   seperti paket sebelumnya.
4. **Tonjolkan tautan live demo** di bagian atas deskripsi produk (saat ini
   tautannya berada di akhir deskripsi). Contoh kalimat pembuka:
   "▶ Live demo: <tautan demo>" tepat di bawah judul deskripsi.
5. **Samakan lisensi**: saat ini ColdFleet tertulis single-license dan IndusERP
   MIT. Pilih satu kebijakan untuk keduanya, atau jelaskan perbedaannya secara
   eksplisit di deskripsi agar pembeli tidak bingung.
6. **Video promo**: unggah versi lanskap sebagai video produk Gumroad bila
   didukung halaman produk; versi vertikal untuk promosi Threads/IG/TikTok
   @havenarastudio. Nama brand: **Havenara**.
7. Pertimbangkan **bundle** ColdFleet + IndusERP (mis. $49) sebagai produk
   tambahan — keputusan harga di tangan Aris.

## Yang tidak boleh diubah

- Harga $29 per produk (kecuali Aris memutuskan bundle).
- Tautan live demo GitHub Pages di atas (demo resmi produk).
- Jangan menampilkan API key/secret apa pun di gambar/video/deskripsi.

## Setelah selesai

- Kabari Aris tautan produk yang sudah ter-update untuk diperiksa.
- Bila ada kendala unggah (ukuran file, format), tulis di `gumroad/README.md`
  pada branch `assets/gumroad-covers` repo terkait; Dadang akan menyesuaikan asetnya.
