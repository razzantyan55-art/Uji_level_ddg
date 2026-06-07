const EXCHANGE_RATE = 15000;

const produkMinuman = [
    { id: 103, title: "Matcha Latte Premium Powder 250g", price: 5, category: "minuman", description: "Teh hijau Jepang asli kualitas premium.", image: "https://images.pexels.com/photos/5362562/pexels-photo-5362562.jpeg?auto=compress&cs=tinysrgb&w=500" }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid') || document.getElementById('minuman-grid');
    if (grid) {
        grid.innerHTML = '';
        produkMinuman.forEach(p => {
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