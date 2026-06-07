const EXCHANGE_RATE = 15000;

const produkMakanan = [
    { 
        id: 102, 
        title: "Paket Hampers Makanan Ringan Premium", 
        price: 8, 
        category: "makanan", 
        description: "Kumpulan camilan kue kering.", 
        image: "https://images.unsplash.com/photo-1531496730074-83b638c0a7ac?w=500&auto=format&fit=crop" 
    },
    { 
        id: 108, 
        title: "Cokelat Batangan Artisan Dark Chocolate 75%", 
        price: 4, 
        category: "makanan", 
        description: "Cokelat hitam premium asli.", 
        image: "https://images.unsplash.com/photo-1548907040-4d42b3228b34?w=500&auto=format&fit=crop" 
    },
    { 
        id: 109, 
        title: "Keripik Kentang Truffle Gurih Renyah Crispy", 
        price: 3, 
        category: "makanan", 
        description: "Keripik kentang rasa truffle mewah.", 
        image: "https://images.unsplash.com/photo-1566478431375-73852e9ac7f1?w=500&auto=format&fit=crop" 
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid') || document.getElementById('makanan-grid');
    if (grid) {
        grid.innerHTML = '';
        produkMakanan.forEach(p => {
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
});

function viewDetail(id) {
    localStorage.setItem('selected_product_id', id);
    window.location.href = 'detail.html'; 
}