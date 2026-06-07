const api = "https://fakestoreapi.com/products/category/women's clothing";

document.addEventListener('DOMContentLoaded', () => {
    fetch(api)
        .then(res => res.json())
        .then(products => {
            const grid = document.getElementById('product-grid');
            grid.innerHTML = '';
            products.forEach(p => {
                grid.innerHTML += `
                    <div class="bg-white border rounded-xl p-4 shadow-sm cursor-pointer" onclick="localStorage.setItem('selected_product_id', ${p.id}); window.location.href='detail.html';">
                        <img src="${p.image}" class="h-40 mx-auto object-contain">
                        <h3 class="text-sm font-semibold mt-4 line-clamp-2">${p.title}</h3>
                        <p class="font-bold text-sm mt-2">Rp ${(p.price * 15000).toLocaleString('id-ID')}</p>
                    </div>`;
            });
        });
});