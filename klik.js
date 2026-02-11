// Fungsi untuk menampilkan modal deskripsi
function tampilkanDeskripsi(nama) {
    // Cari elemen deskripsi yang sesuai (misalnya: deskripsiFred)
    const modal = document.getElementById('deskripsi' + nama.charAt(0).toUpperCase() + nama.slice(1));
    
    // Tampilkan modal (mengubah display: none menjadi display: block/flex)
    if (modal) {
        modal.style.display = 'block'; 
        // Anda juga bisa menambahkan class CSS untuk animasi: modal.classList.add('aktif');
    }
}

// Fungsi untuk menyembunyikan modal deskripsi
function sembunyikanDeskripsi(nama) {
    const modal = document.getElementById('deskripsi' + nama.charAt(0).toUpperCase() + nama.slice(1));
    if (modal) {
        modal.style.display = 'none';
        // atau modal.classList.remove('aktif');
    }
}