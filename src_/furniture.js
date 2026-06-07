const EXCHANGE_RATE = 15000;

const produkFurniture = [
    { id: 104, title: "Kursi Kerja Minimalis Ergonomis Wood", price: 60, category: "furniture", description: "Kursi kayu minimalis berdesain ergonomis.", image: "https://images.pexels.com/photos/5675380/pexels-photo-5675380.jpeg?auto=compress&cs=tinysrgb&w=500" }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid') || document.getElementById('furniture-grid');
    if (grid) {
        grid.innerHTML = '';
        produkFurniture.forEach(p => {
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