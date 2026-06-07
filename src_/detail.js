const api = "https://fakestoreapi.com/products";
const EXCHANGE_RATE = 15000;
let currentProduct = null;
let jumlahBarang = 1; 

// DATA PRODUK TAMBAHAN (SUDAH DISINKRONKAN LENGKAP DENGAN PROJECT.JS)
const produkTambahan = [
    // 👟 KATEGORI SEPATU
    { id: 101, title: "Sepatu Sneakers Running Pro Modern", price: 35, category: "sepatu", description: "Sepatu sneakers olahraga super ringan.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 105, title: "Sepatu Sneakers Classic Canvas Black", price: 20, category: "sepatu", description: "Sepatu canvas klasik santai.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500" },
    { id: 106, title: "Sepatu Kulit Formal Oxford Premium", price: 55, category: "sepatu", description: "Sepatu kulit asli formal mewah.", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500" },
    { id: 107, title: "Sepatu Olahraga Running Sport Air", price: 42, category: "sepatu", description: "Sepatu lari dengan bantalan udara.", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500" },
    
    // 🍔 KATEGORI MAKANAN
    { id: 102, title: "Paket Hampers Makanan Ringan Premium", price: 8, category: "makanan", description: "Kumpulan camilan kue kering.", image: "https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=500" },
    { id: 108, title: "Cokelat Batangan Artisan Dark Chocolate 75%", price: 4, category: "makanan", description: "Cokelat hitam premium asli.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
    { id: 109, title: "Keripik Kentang Truffle Gurih Renyah Crispy", price: 3, category: "makanan", description: "Keripik kentang rasa truffle mewah.", image: "https://images.unsplash.com/photo-1518047601542-79f18c655718?w=500" },
    { id: 110, title: "Kue Cookies Choco Chip Lembut Premium", price: 5, category: "makanan", description: "Kue kering cokelat lumer.", image: "https://images.unsplash.com/photo-1499636136210-6f4ce9127153?w=500" },
    
    // 🥤 KATEGORI MINUMAN
    { id: 103, title: "Matcha Latte Premium Powder 250g", price: 5, category: "minuman", description: "Teh hijau Jepang asli.", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500" },
    { id: 111, title: "Biji Kopi Arabika Gayo Sumatra 200g", price: 7, category: "minuman", description: "Biji kopi Arabika roasted pilihan.", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500" },
    { id: 112, title: "Susu Almond Organik Rasa Vanilla 1L", price: 6, category: "minuman", description: "Susu almond sehat rendah kalori.", image: "https://images.unsplash.com/photo-1568651341597-90fbdf85be56?w=500" },
    { id: 113, title: "Teh Chamomile Organik Penenang Tidur", price: 4, category: "minuman", description: "Teh herbal bunga chamomile.", image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500" },
    
    // 🪑 KATEGORI FURNITURE
    { id: 104, title: "Kursi Kerja Minimalis Ergonomis Wood", price: 60, category: "furniture", description: "Kursi kayu minimalis berdesain ergonomis.", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500" },
    { id: 114, title: "Meja Laptop Belajar Kerja Kayu Estetik", price: 45, category: "furniture", description: "Meja kayu solid rangka besi.", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500" },
    { id: 115, title: "Lampu Meja Belajar Minimalis Modern LED", price: 15, category: "furniture", description: "Lampu meja estetik kamar tidur.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
    { id: 116, title: "Rak Buku Kayu Tempel Dinding Minimalis", price: 25, category: "furniture", description: "Rak gantung estetik hemat tempat.", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500" }
];

document.addEventListener('DOMContentLoaded', () => {
    const id = localStorage.getItem('selected_product_id') || localStorage.getItem('smartstore_detail_id');
    if(!id) { window.location.href = 'toko.html'; return; }

    if (parseInt(id) > 100) {
        const p = produkTambahan.find(item => item.id === parseInt(id));
        if (p) {
            currentProduct = p;
            renderDetailProduk(p);
        } else {
            alert('Produk tidak ditemukan!');
            window.location.href = 'toko.html';
        }
    } else {
        fetch(`${api}/${id}`)
            .then(res => res.json())
            .then(p => {
                currentProduct = p;
                renderDetailProduk(p);
            })
            .catch(err => {
                console.error("Gagal memuat detail dari API:", err);
            });
    }
});

function renderDetailProduk(p) {
    // Jalur fallback aman kalau ID elemen bawaan HTML lu pakai class atau id berbeda
    const imgEl = document.getElementById('detail-img') || document.querySelector('main img') || document.getElementById('detail-image');
    const titleEl = document.getElementById('detail-title') || document.querySelector('main h1') || document.getElementById('detail-title');
    const priceEl = document.getElementById('detail-price') || document.querySelector('.text-2xl') || document.getElementById('detail-price');
    const descEl = document.getElementById('detail-desc') || document.querySelector('main p') || document.getElementById('detail-description');

    if(imgEl) imgEl.src = p.image;
    if(titleEl) titleEl.innerText = p.title;
    if(priceEl) priceEl.innerText = `Rp ${(p.price * EXCHANGE_RATE).toLocaleString('id-ID')}`;
    if(descEl) descEl.innerText = p.description;
}

window.ubahJumlah = function(nilai) {
    jumlahBarang += nilai;
    if (jumlahBarang < 1) {
        jumlahBarang = 1;
    }
    const qtyEl = document.getElementById('product-quantity') || document.getElementById('quantity');
    if (qtyEl) qtyEl.innerText = jumlahBarang;
}

window.addToCart = function() {
    if(!currentProduct) return;

    const user = localStorage.getItem('smartstore_user');
    if (!user) {
        alert('Maaf, Anda harus login terlebih dahulu untuk menambahkan barang ke keranjang!');
        window.location.href = 'login.html'; 
        return; 
    }

    let keranjang = JSON.parse(localStorage.getItem("keranjangBelanja")) || [];
    const produkSama = keranjang.find(item => item.id === currentProduct.id);

    if (produkSama) {
        produkSama.jumlah = (produkSama.jumlah || 0) + jumlahBarang;
    } else {
        let produkBaru = { ...currentProduct, jumlah: jumlahBarang };
        keranjang.push(produkBaru);
    }
    
    localStorage.setItem("keranjangBelanja", JSON.stringify(keranjang));
    alert(`Berhasil menambahkan ${jumlahBarang} barang ke keranjang belanja!`);
    window.location.href = 'Cart.html';
}