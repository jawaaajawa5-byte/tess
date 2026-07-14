# ShopNow — Business Overview

## 1. Ringkasan

ShopNow adalah prototipe platform e-commerce yang melayani penjualan produk lintas kategori (Fashion, Sepatu, Elektronik, Gadget, Aksesoris) dengan pengalaman belanja online standar: jelajah produk, keranjang, checkout, dan pelacakan pesanan — dilengkapi panel admin untuk mengelola operasional toko.

## 2. Target Pengguna

| Segmen | Kebutuhan |
|---|---|
| **Pembeli (Customer)** | Belanja online yang cepat, mudah, dan bisa dipantau statusnya |
| **Admin / Pemilik Toko** | Alat untuk mengelola stok produk, memverifikasi pembayaran, dan memproses pesanan tanpa perlu tim IT |

## 3. Proposisi Nilai

- **Untuk pembeli:** Katalog produk yang jelas per kategori, proses checkout ringkas, banyak pilihan pembayaran (QRIS, Debit, COD), serta riwayat & invoice pesanan yang mudah diakses.
- **Untuk pemilik toko:** Dashboard admin all-in-one — kelola produk, verifikasi pembayaran, kelola pesanan, dan kelola user — tanpa ketergantungan pada sistem pihak ketiga yang mahal.

## 4. Alur Bisnis Utama (Customer Journey)

1. **Temukan produk** — pembeli menjelajah dari homepage (kategori) atau halaman katalog produk.
2. **Tambah ke keranjang / wishlist** — pembeli menyimpan produk yang diminati.
3. **Checkout** — isi data pengiriman, pilih kota (ongkir dihitung otomatis), dan pilih metode pembayaran.
4. **Pembayaran** — scan QRIS, bayar dengan debit, atau pilih COD.
5. **Verifikasi (sisi admin)** — admin mengecek dan memverifikasi status pembayaran secara manual di `admin-payment.html`.
6. **Pemrosesan pesanan** — admin memperbarui status pesanan (diproses → dikirim → selesai) di `admin-orders.html`.
7. **Purna-transaksi** — pembeli dapat melihat invoice dan riwayat pesanan kapan pun.

## 5. Model Operasional Saat Ini (Prototype)

Versi ini adalah **prototipe front-end** (belum terhubung backend/database sungguhan):

- Data tersimpan lokal di browser masing-masing pengguna (`localStorage`), belum terpusat di server.
- Verifikasi pembayaran QRIS dilakukan **manual oleh admin**, bukan otomatis via payment gateway.
- Cocok untuk: demo produk ke calon investor/klien, uji coba alur UX, atau basis pengembangan lanjutan (MVP awal).
- Belum cocok untuk: operasional toko nyata dengan banyak pengguna simultan, karena data tidak sinkron antar perangkat.

## 6. Kategori & Katalog Saat Ini

16 produk contoh di 5 kategori: **Fashion** (kaos, jeans, hoodie), **Sepatu** (sneakers, running, sandal), **Elektronik** (smartwatch, earphone, speaker), **Gadget** (powerbank, tripod, mouse), **Aksesoris** (tas, kacamata, topi, dompet). Rentang harga: Rp 55.000 – Rp 450.000.

## 7. Peluang Pengembangan Lanjutan

| Area | Potensi Pengembangan |
|---|---|
| **Backend & Database** | Migrasi dari `localStorage` ke server + database agar data terpusat dan aman |
| **Pembayaran** | Integrasi payment gateway (QRIS dinamis, e-wallet, kartu kredit) untuk verifikasi otomatis |
| **Logistik** | Integrasi API ekspedisi untuk ongkir real-time & tracking pengiriman |
| **Marketing** | Promo/diskon, voucher, program loyalitas, rekomendasi produk |
| **Skalabilitas** | Multi-admin/multi-toko (marketplace model), manajemen stok multi-gudang |
| **Analitik** | Dashboard penjualan, produk terlaris, perilaku pembeli |

## 8. Ringkasan Status Proyek

**Tahap:** Prototype / MVP front-end — siap didemokan, memerlukan backend nyata sebelum go-live sebagai bisnis produksi.
