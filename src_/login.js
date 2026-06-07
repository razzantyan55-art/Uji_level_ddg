document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            // 1. Mencegah halaman reload otomatis saat tombol login ditekan
            e.preventDefault();

            // 2. Mengambil data dari input HTML
            const usernameInput = document.getElementById('username').value.trim();
            const passwordInput = document.getElementById('password').value.trim();

            // 3. Validasi sederhana (Sesuaikan dengan username & password yang kamu inginkan)
            // Di sini disamakan dengan contoh placeholder gambar: admin@areacode.com
            if (usernameInput === 'Rajan123' && passwordInput === '101010') {
                
                // Simpan nama pengguna ke localStorage agar proteksi keranjang terbuka
                localStorage.setItem('smartstore_user', 'Rajan123');
                
                alert('Login Berhasil! Selamat datang kembali.');
                
                // 4. Dialihkan ke halaman utama toko kamu
                window.location.href = 'toko.html'; 

            } else if (usernameInput === '' || passwordInput === '') {
                alert('Username dan Password tidak boleh kosong!');
            } else {
                // Alternatif akun bebas jika kamu ingin bebas mengetik apa saja saat testing:
                localStorage.setItem('smartstore_user', usernameInput.split('@')[0]);
                alert('Login Berhasil (Sesi Test)!');
                window.location.href = 'toko.html';
            }
        });
    } else {
        console.error("Elemen dengan ID 'login-form' tidak ditemukan di halaman HTML ini.");
    }
});