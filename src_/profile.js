document.addEventListener('DOMContentLoaded', () => {
    // Mengambil nama user yang login dari localStorage sesuai sistem tokomu
    const namaUser = localStorage.getItem('smartstore_user');
    const profileNameEl = document.getElementById('profile-name');

    if (namaUser) {
        // Jika user ada, tampilkan namanya di halaman profil
        if (profileNameEl) {
            profileNameEl.innerText = namaUser;
        }
    } else {
        // Jika tidak ada user yang login, proteksi halaman dan tendang balik ke login/toko
        alert("Anda belum login! Silakan login terlebih dahulu.");
        window.location.href = 'toko.html'; 
    }
});

// Fungsi untuk kembali ke halaman utama toko
function kembaliKeToko() {
    window.location.href = 'toko.html';
}

// Fungsi untuk logout
function logoutUser() {
    const yakin = confirm("Apakah Anda yakin ingin keluar?");
    if (yakin) {
        localStorage.removeItem('smartstore_user');
        window.location.href = 'toko.html'; // Balik ke toko (nanti sistem tokomu otomatis ngereset ke mode tamu)
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Menampilkan nama user Razzan_hahay otomatis dari localStorage jika ada
    const namaUser = localStorage.getItem('smartstore_user');
    const profileNameEl = document.getElementById('profile-name');

    if (namaUser && profileNameEl) {
        profileNameEl.innerText = namaUser;
    }
});

// 1. Fungsi untuk tombol 'Kembali ke Beranda'
function kembaliKeToko() {
    window.location.href = 'toko.html';
}