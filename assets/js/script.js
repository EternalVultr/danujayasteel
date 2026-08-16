// Menunggu seluruh elemen HTML selesai dimuat sebelum menjalankan script
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. SMOOTH SCROLLING (Efek Scroll Halus)
       ========================================================================== */
    // Mencari semua link yang berawalan dengan "#" (anchor link)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Mengabaikan jika href hanya "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Melakukan scroll halus ke elemen yang dituju
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ==========================================================================
       2. INTEGRASI TOMBOL PESAN KE WHATSAPP
       ========================================================================== */
    // Menangkap semua tombol di dalam product-card dan tombol dengan class btn-order
    const actionButtons = document.querySelectorAll('.product-card button, .btn-order');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Deteksi nama produk atau layanan dari kartu produk yang diklik
            const productCard = e.target.closest('.product-card');
            let productName = "layanan konstruksi / bengkel las";
            
            if (productCard) {
                const titleElement = productCard.querySelector('h3');
                if (titleElement) {
                    productName = titleElement.innerText;
                }
            }
            
            // Pengaturan Nomor WhatsApp dan Pesan Otomatis (Menggunakan nomor flyer Danu Jaya Steel)
            const phoneNumber = "6285171702548"; 
            const message = `Halo Danu Jaya Steel, saya tertarik untuk memesan atau berkonsultasi mengenai *${productName}*. Bisa minta informasi lebih lanjut?`;
            
            // Membuat link WhatsApp dengan teks yang sudah di-encode
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            
            // Buka WhatsApp di tab baru
            window.open(whatsappUrl, '_blank');
        });
    });

    /* ==========================================================================
       3. EFEK BAYANGAN PADA HEADER SAAT DI-SCROLL
       ========================================================================== */
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // Menambah bayangan jika di-scroll ke bawah
            header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
            header.style.backgroundColor = 'rgba(8, 30, 67, 0.95)'; // Transparan sedikit
        } else {
            // Mengembalikan ke kondisi semula saat di posisi paling atas
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            header.style.backgroundColor = '#081e43';
        }
    });

    /* ==========================================================================
       4. POP-UP MODAL PROMO (TAMPIL OTOMATIS SAAT HARAMAN DIMUAT)
       ========================================================================== */
    const promoModal = document.getElementById('promoModal');
    const closeBtn = document.querySelector('.modal-close');

    if (promoModal) {
        // Tampilkan modal secara otomatis
        promoModal.style.display = 'flex';

        // Tutup modal ketika tombol X diklik
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                promoModal.style.display = 'none';
            });
        }

        // Tutup modal jika area luar gambar diklik
        window.addEventListener('click', (e) => {
            if (e.target === promoModal) {
                promoModal.style.display = 'none';
            }
        });
    }

});