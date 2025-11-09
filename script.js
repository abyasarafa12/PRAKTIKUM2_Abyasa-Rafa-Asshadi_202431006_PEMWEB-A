/* =================================================
  BAGIAN 2: INTERAKTIVITAS MENGGUNAKAN JAVASCRIPT
  =================================================
*/

// Menunggu hingga seluruh dokumen HTML selesai dimuat
document.addEventListener('DOMContentLoaded', function() {

    // (2a) Fitur klik Subjudul (h3) untuk sembunyikan konten
    
    // 1. Pilih elemen yang akan diklik
    const subjudul = document.getElementById('info-penulis');
    
    // 2. Pilih elemen yang akan disembunyikan
    const laporanContainer = document.querySelector('.laporan-container');
    const tombolMode = document.getElementById('toggle-mode');

    // 3. Tambahkan 'event listener' (pendengar aksi) 'click'
    //    Kita cek dulu apakah elemennya ada (tidak null)
    if (subjudul) {
        subjudul.addEventListener('click', function() {
            // 4. Tampilkan popup confirm()
            const konfirmasi = confirm('Apakah Anda yakin ingin menyembunyikan seluruh konten laporan?');
            
            // 5. Jika "Ya" (true), sembunyikan elemen
            if (konfirmasi) {
                // Pastikan elemen target juga ada
                if (laporanContainer) {
                    laporanContainer.style.display = 'none';
                }
                if (tombolMode) {
                    tombolMode.style.display = 'none';
                }
                
                // (Opsional) Beri tahu cara mengembalikan
                alert('Konten disembunyikan. Muat ulang halaman (Refresh) untuk menampilkan kembali.');
            }
            // Jika "Tidak" (false), tidak terjadi apa-apa (sesuai permintaan)
        });
    }

    
    // (2b) Fitur tombol untuk ganti mode (Rapi / Berantakan)

    // 1. Pilih tombolnya
    const toggleButton = document.getElementById('toggle-mode');

    // 2. Tambahkan event listener 'click'
    if (toggleButton) {
        toggleButton.addEventListener('click', function() {
            // 3. Toggle (tambah/hapus) class 'mode-berantakan' pada <body>
            document.body.classList.toggle('mode-berantakan');
            
            // 4. (Opsional) Ganti teks tombol agar sesuai dengan mode
            if (document.body.classList.contains('mode-berantakan')) {
                toggleButton.textContent = 'Ganti ke Mode Rapi';
            } else {
                toggleButton.textContent = 'Ganti ke Mode Berantakan';
            }
        });
    }

});