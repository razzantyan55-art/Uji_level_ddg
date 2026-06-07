document.addEventListener('DOMContentLoaded', () => {
    // Hapus session user
    localStorage.removeItem('smartstore_user');

    // Pindahkan kembali ke toko.html setelah 1.2 detik
    setTimeout(() => {
        window.location.href = 'toko.html';
    }, 1200);
});