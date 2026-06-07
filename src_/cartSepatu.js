const EXCHANGE_RATE = 15000;

const produkSepatu = [
    { id: 101, title: "Sepatu Sneakers Running Pro Modern", price: 35, category: "sepatu", description: "Sepatu sneakers olahraga super ringan.", image: "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500" },
    { id: 105, title: "Sepatu Sneakers Classic Canvas Black White", price: 20, category: "sepatu", description: "Sepatu canvas klasik nyaman.", image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { id: 106, title: "Sepatu Formal Kulit Oxford Premium Elegance", price: 55, category: "sepatu", description: "Sepatu kulit asli formal.", image: "https://images.pexels.com/photos/15338676/pexels-photo-15338676.jpeg?auto=compress&cs=tinysrgb&w=500" },
    { id: 126, title: "Sepatu Slip-On Kasual Rajut Breathable", price: 22, category: "sepatu", description: "Sepatu slip-on praktis adem.", image: "https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=500" }
];

document.addEventListener('DOMContentLoaded', () => {
    // Cari wadahnya, sesuaikan dengan ID di html kamu (product-grid)
    const grid = document.getElementById('product-grid') || document.getElementById('sepatu-grid');
    if (grid) {
        grid.innerHTML = '';
        produkSepatu.forEach(p => {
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