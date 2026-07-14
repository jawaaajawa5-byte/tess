# ShopNow — Platform E-Commerce

ShopNow adalah website e-commerce sederhana berbasis HTML, CSS, dan JavaScript murni (vanilla), dengan data disimpan di `localStorage` browser (tanpa backend/database eksternal).

## Cara Menjalankan

1. Ekstrak folder `shopnow/` ke lokasi manapun di komputer Anda.
2. Buka file `index.html` langsung di browser (klik dua kali), atau jalankan lewat local server (Live Server, XAMPP, dll) untuk pengalaman terbaik.
3. Data awal (produk, akun demo) otomatis terisi ke `localStorage` saat pertama kali dibuka.

### Akun Demo

| Role  | Email               | Password  |
|-------|---------------------|-----------|
| Admin | admin@shopnow.com   | admin123  |
| User  | user@shopnow.com    | user123   |

## Struktur Folder

```
shopnow/
├── index.html              Halaman utama (hero, kategori, produk terbaru)
├── products.html           Katalog produk + filter kategori
├── product-detail.html     Detail satu produk
├── cart.html                Keranjang belanja
├── checkout.html           Form checkout & pemilihan metode pembayaran
├── success.html            Halaman sukses setelah checkout
├── invoice.html            Invoice pesanan
├── order-history.html      Riwayat pesanan user
├── wishlist.html           Produk yang disimpan (wishlist)
├── login.html / register.html   Autentikasi user
├── profile.html            Profil user
├── admin.html               Dashboard admin
├── admin-products.html     Kelola produk (CRUD)
├── admin-orders.html       Kelola & verifikasi pesanan
├── admin-payment.html      Verifikasi pembayaran QRIS/Debit
├── admin-users.html        Kelola akun user
├── css/                     Stylesheet (style, dark mode, responsive)
├── js/                      Seluruh logika aplikasi (lihat di bawah)
└── images/
    ├── products/            Foto produk
    ├── payment/              Gambar QRIS pembayaran
    └── users/                Avatar user
```

## Modul JavaScript (`js/`)

| File | Fungsi |
|---|---|
| `storage-setup.js` | Seed data awal (produk, user demo) ke `localStorage` |
| `auth.js` | Login, register, cek sesi login |
| `products.js` / `product-detail.js` | Menampilkan katalog & detail produk |
| `categories.js` | Menampilkan kategori di homepage |
| `cart.js` | Logika keranjang belanja |
| `wishlist.js` | Logika wishlist |
| `checkout.js` | Proses checkout, ongkir, metode pembayaran |
| `invoice.js` | Cetak/tampilkan invoice |
| `order-history.js` | Riwayat pesanan user |
| `profile.js` | Edit profil user |
| `admin.js` / `admin-products.js` | Dashboard admin & kelola produk |
| `admin-orders.js` | Kelola status pesanan |
| `admin-payment.js` | Verifikasi pembayaran manual |
| `admin-users.js` | Kelola akun user |
| `darkmode.js` | Toggle mode gelap |
| `utils.js` | Fungsi bantu bersama (format rupiah, render card produk, dll) |

## Data & Penyimpanan

Semua data (produk, user, cart, wishlist, pesanan) disimpan di `localStorage` browser dengan key: `products`, `users`, `cart`, `wishlist`, `orders`.

> **Catatan:** `storage-setup.js` memakai penanda versi (`productsSeedVersion`). Jika Anda mengubah daftar/gambar produk di `storage-setup.js`, naikkan angka `PRODUCTS_SEED_VERSION` agar data lama di browser pengguna otomatis ter-refresh.

## Kategori Produk

Fashion, Sepatu, Elektronik, Gadget, Aksesoris — total 16 produk contoh.

## Metode Pembayaran

QRIS (dengan gambar QR statis), Kartu Debit, dan COD (Cash on Delivery).

## Keterbatasan (Prototype)

- Tidak ada backend/database — semua data hilang jika `localStorage` browser dibersihkan atau dibuka di device lain.
- Pembayaran QRIS bersifat statis (bukan QRIS dinamis yang terhubung payment gateway); verifikasi pembayaran dilakukan manual oleh admin.
- Tidak ada validasi keamanan sisi server (cocok untuk demo/prototype, belum untuk produksi).
