/* ==========================================================
   STORAGE-SETUP.JS
   Menyiapkan data awal (seed) di localStorage jika belum ada.
   ========================================================== */

(function () {

    // ---------- PRODUCTS ----------
    // Versi data seed produk. Naikkan angka ini setiap kali daftar/gambar produk
    // di bawah diubah, supaya localStorage lama otomatis di-refresh.
    const PRODUCTS_SEED_VERSION = "2";
    if (localStorage.getItem("productsSeedVersion") !== PRODUCTS_SEED_VERSION) {
        localStorage.removeItem("products");
        localStorage.setItem("productsSeedVersion", PRODUCTS_SEED_VERSION);
    }
    if (!localStorage.getItem("products")) {
        const products = [
            { id: 1, name: "Kaos Polos Premium", category: "Fashion", price: 85000, stock: 42, image: "images/products/kaos-polos.jpeg", description: "Kaos polos bahan cotton combed 30s, nyaman dipakai sehari-hari.", rating: 4.7, sold: 210 },
            { id: 2, name: "Celana Jeans Slimfit", category: "Fashion", price: 210000, stock: 25, image: "images/products/jeans.jpeg", description: "Celana jeans slimfit dengan bahan stretch yang nyaman.", rating: 4.5, sold: 98 },
            { id: 3, name: "Jaket Hoodie Oversize", category: "Fashion", price: 175000, stock: 30, image: "images/products/hoodie.jpeg", description: "Hoodie oversize unisex, bahan fleece tebal anti pilling.", rating: 4.8, sold: 154 },
            { id: 4, name: "Sepatu Sneakers Classic", category: "Sepatu", price: 320000, stock: 18, image: "images/products/sneakers.jpeg", description: "Sneakers classic dengan sol empuk dan desain minimalis.", rating: 4.6, sold: 176 },
            { id: 5, name: "Sepatu Running Pro", category: "Sepatu", price: 450000, stock: 12, image: "images/products/running.jpeg", description: "Sepatu lari dengan teknologi bantalan udara untuk performa maksimal.", rating: 4.9, sold: 88 },
            { id: 6, name: "Sandal Slip-On", category: "Sepatu", price: 95000, stock: 40, image: "images/products/sandal.jpeg", description: "Sandal slip-on ringan dan mudah digunakan.", rating: 4.3, sold: 132 },
            { id: 7, name: "Smart Watch Series X", category: "Elektronik", price: 350000, stock: 15, image: "images/products/smartwatch.webp", description: "Smartwatch dengan fitur monitor detak jantung dan notifikasi pintar.", rating: 4.6, sold: 64 },
            { id: 8, name: "Wireless Earphone TWS", category: "Elektronik", price: 250000, stock: 33, image: "images/products/earphone.jpeg", description: "Earphone TWS dengan kualitas suara jernih dan baterai tahan lama.", rating: 4.5, sold: 210 },
            { id: 9, name: "Speaker Bluetooth Portable", category: "Elektronik", price: 180000, stock: 20, image: "images/products/speaker.jpeg", description: "Speaker bluetooth portable dengan suara bass menggelegar.", rating: 4.4, sold: 77 },
            { id: 10, name: "Power Bank 10000mAh", category: "Gadget", price: 145000, stock: 50, image: "images/products/powerbank.jpeg", description: "Power bank kapasitas besar dengan fast charging.", rating: 4.7, sold: 245 },
            { id: 11, name: "Tripod HP Fleksibel", category: "Gadget", price: 65000, stock: 60, image: "images/products/tripod.jpeg", description: "Tripod fleksibel cocok untuk foto dan live streaming.", rating: 4.2, sold: 190 },
            { id: 12, name: "Mouse Wireless Silent", category: "Gadget", price: 90000, stock: 45, image: "images/products/mouse.jpeg", description: "Mouse wireless dengan klik senyap dan desain ergonomis.", rating: 4.5, sold: 168 },
            { id: 13, name: "Tas Ransel Anti Air", category: "Aksesoris", price: 165000, stock: 22, image: "images/products/tas.jpeg", description: "Tas ransel anti air dengan banyak kompartemen.", rating: 4.6, sold: 120 },
            { id: 14, name: "Kacamata Sunglasses UV Protection", category: "Aksesoris", price: 75000, stock: 35, image: "images/products/kacamata.jpeg", description: "Kacamata hitam dengan perlindungan UV400.", rating: 4.3, sold: 96 },
            { id: 15, name: "Topi Baseball Cap", category: "Aksesoris", price: 55000, stock: 55, image: "images/products/topi.jpeg", description: "Topi baseball cap bahan katun adjustable.", rating: 4.1, sold: 140 },
            { id: 16, name: "Dompet Kulit Pria", category: "Aksesoris", price: 120000, stock: 28, image: "images/products/dompet.jpeg", description: "Dompet kulit asli dengan banyak slot kartu.", rating: 4.5, sold: 84 }
        ];
        localStorage.setItem("products", JSON.stringify(products));
    }

    // ---------- USERS ----------
    if (!localStorage.getItem("users")) {
        const users = [
            { name: "Administrator", email: "admin@shopnow.com", phone: "081234567890", password: "admin123", role: "admin", address: "Kantor Pusat ShopNow", status: "active", joinDate: "01/01/2026" },
            { name: "User ShopNow", email: "user@shopnow.com", phone: "081298765432", password: "user123", role: "user", address: "-", status: "active", joinDate: "05/01/2026" }
        ];
        localStorage.setItem("users", JSON.stringify(users));
    }

    // ---------- CART / WISHLIST / ORDERS ----------
    if (!localStorage.getItem("cart")) localStorage.setItem("cart", JSON.stringify([]));
    if (!localStorage.getItem("wishlist")) localStorage.setItem("wishlist", JSON.stringify([]));
    if (!localStorage.getItem("orders")) localStorage.setItem("orders", JSON.stringify([]));

})();
