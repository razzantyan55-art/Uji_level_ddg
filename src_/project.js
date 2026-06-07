const api = "https://fakestoreapi.com/products";
let listProduk = [];
const EXCHANGE_RATE = 15000;

// ====== DATA PRODUK TAMBAHAN (KATEGORI HURUF KECIL AGAR COCOK SAAT DIKLIK) ======
const produkTambahan = [
    { id: 101, title: "Sepatu Sneakers Running Pro Modern", price: 35, category: "sepatu", description: "Sepatu sneakers olahraga super ringan.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 105, title: "Sepatu Sneakers Classic Canvas Black", price: 20, category: "sepatu", description: "Sepatu canvas klasik santai.", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500" },
    { id: 106, title: "Sepatu Kulit Formal Oxford Premium", price: 55, category: "sepatu", description: "Sepatu kulit asli formal mewah.", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500" },
    { id: 107, title: "Sepatu Olahraga Running Sport Air", price: 42, category: "sepatu", description: "Sepatu lari dengan bantalan udara.", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500" },
    { id: 102, title: "Paket Hampers Makanan Ringan Premium", price: 8, category: "makanan", description: "Kumpulan camilan kue kering.", image: "https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=500" },
    { id: 108, title: "Cokelat Batangan Artisan Dark Chocolate 75%", price: 4, category: "makanan", description: "Cokelat hitam premium asli.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
    { id: 109, title: "Keripik Kentang Truffle Gurih Renyah Crispy", price: 3, category: "makanan", description: "Keripik kentang rasa truffle mewah.", image: "https://images.unsplash.com/photo-1566478431375-73852e9ac7f1?w=500" },
    { id: 110, title: "Kue Cookies Choco Chip Lembut Premium", price: 5, category: "makanan", description: "Kue kering cokelat lumer.", image: "https://images.unsplash.com/photo-1499636136210-6f4ce9127153?w=500" },
    { id: 103, title: "Matcha Latte Premium Powder 250g", price: 5, category: "minuman", description: "Teh hijau Jepang asli.", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500" },
    { id: 111, title: "Biji Kopi Arabika Gayo Sumatra 200g", price: 7, category: "minuman", description: "Biji kopi Arabika roasted pilihan.", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500" },
    { id: 112, title: "Susu Almond Organik Rasa Vanilla 1L", price: 6, category: "minuman", description: "Susu almond sehat rendah kalori.", image: "https://images.unsplash.com/photo-1568651341597-90fbdf85be56?w=500" },
    { id: 113, title: "Teh Chamomile Organik Penenang Tidur", price: 4, category: "minuman", description: "Teh herbal bunga chamomile.", image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500" },
    { id: 104, title: "Kursi Kerja Minimalis Ergonomis Wood", price: 60, category: "furniture", description: "Kursi kayu minimalis berdesain ergonomis.", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500" },
    { id: 114, title: "Meja Laptop Belajar Kerja Kayu Estetik", price: 45, category: "furniture", description: "Meja kayu solid rangka besi.", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500" },
    { id: 115, title: "Lampu Meja Belajar Minimalis Modern LED", price: 15, category: "furniture", description: "Lampu meja estetik kamar tidur.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
    { id: 116, title: "Rak Buku Kayu Tempel Dinding Minimalis", price: 25, category: "furniture", description: "Rak gantung estetik hemat tempat.", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500" }
];

// FUNGSI FILTER KATEGORI (DIKUNCI AGAR GLOBAL)
function filterKategori(namaKategori) {
    if (!namaKategori || namaKategori === 'all') {
        tampilkanGrid(listProduk);
        return;
    }
    const target = namaKategori.toLowerCase().trim();
    
    const hasilFilter = listProduk.filter(p => {
        const katProduk = p.category.toLowerCase();
        if (target === 'mens' || target === "men's clothing") return katProduk === "men's clothing";
        if (target === 'womens' || target === "women's clothing") return katProduk === "women's clothing";
        if (target === 'jewelry' || target === 'jewelery') return katProduk === "jewelery";
        return katProduk === target;
    });

    tampilkanGrid(hasilFilter);
}
window.filterKategori = filterKategori;

document.addEventListener('DOMContentLoaded', () => {
    checkUser();
    const grid = document.getElementById('product-grid');
    if (grid) {
        fetch(api)
            .then(res => res.json())
            .then(products => {
                listProduk = [...products, ...produkTambahan];
                tampilkanGrid(listProduk);
                setupSearch(); 
            })
            .catch(() => {
                listProduk = [...produkTambahan];
                tampilkanGrid(listProduk);
                setupSearch();
            });
    }
});

function tampilkanGrid(produkArray) {
    const grid = document.getElementById('product-grid');
    if (grid) {
        grid.innerHTML = '';
        if (produkArray.length === 0) {
            grid.innerHTML = '<p class="col-span-full text-center py-10 text-gray-400">Produk tidak ditemukan...</p>';
            return;
        }
        produkArray.forEach(p => {
            let priceIDR = (p.price * EXCHANGE_RATE).toLocaleString('id-ID');
            grid.innerHTML += `
                <div class="bg-white border rounded-xl overflow-hidden shadow-sm p-4 cursor-pointer hover:shadow-md transition-all flex flex-col justify-between" onclick="viewDetail(${p.id})">
                    <div class="h-40 flex items-center justify-center p-2 bg-white">
                        <img src="${p.image}" class="max-h-full object-contain rounded-lg">
                    </div>
                    <div class="mt-4">
                        <span class="text-[10px] uppercase font-extrabold text-blue-500 tracking-wider">${p.category}</span>
                        <h3 class="text-sm font-semibold line-clamp-2 text-gray-800 mt-0.5">${p.title}</h3>
                        <p class="text-sm font-bold text-gray-900 mt-2">Rp ${priceIDR}</p>
                    </div>
                </div>`;
        });
    }
}

function viewDetail(id) {
    localStorage.setItem('selected_product_id', id);
    window.location.href = 'detail.html'; 
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = listProduk.filter(p => p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
            tampilkanGrid(filtered);
        });
    }
}

function checkUser() {
    const user = localStorage.getItem('smartstore_user');
    const userProfile = document.getElementById('user-profile');
    if (user && userProfile) {
        userProfile.innerHTML = `
            <div class="flex items-center gap-3">
                <span onclick="profilePage()" 
                      class="text-sm font-bold text-blue-600 cursor-pointer hover:underline flex items-center gap-1">
                    👤 ${user}
                </span>
                <button onclick="localStorage.removeItem('smartstore_user'); window.location.reload();" 
                        class="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-lg font-medium hover:bg-red-100 transition-all">
                    Logout
                </button>
            </div>
        `;
    }
}

// ====== FUNGSI PROFILE PAGE DIKUNCI BIAR DIJAMIN JALAN GLOBAL ======
function profilePage() {
    window.location.href = 'profile.html'; 
}
window.profilePage = profilePage;