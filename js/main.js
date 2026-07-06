// ===== MENU MOBILE =====
document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('navToggle');
    const menu   = document.getElementById('navMenu');
    if (toggle && menu) {
        toggle.addEventListener('click', function () { menu.classList.toggle('open'); });
    }

    // ===== SLIDESHOW =====
    const slides = document.querySelectorAll('.slide');
    const dots   = document.querySelectorAll('.dot');
    let current  = 0;
    let interval;

    function showSlide(index) {
        slides.forEach((s, i) => s.classList.toggle('active', i === index));
        dots.forEach((d, i)   => d.classList.toggle('active', i === index));
        current = index;
    }
    function nextSlide() { showSlide((current + 1) % slides.length); }
    function prevSlide() { showSlide((current - 1 + slides.length) % slides.length); }
    function startAuto() { interval = setInterval(nextSlide, 5000); }

    if (slides.length > 0) {
        showSlide(0);
        startAuto();
        document.querySelector('.slide-arrow.next')?.addEventListener('click', () => { clearInterval(interval); nextSlide(); startAuto(); });
        document.querySelector('.slide-arrow.prev')?.addEventListener('click', () => { clearInterval(interval); prevSlide(); startAuto(); });
        dots.forEach((dot, i) => dot.addEventListener('click', () => { clearInterval(interval); showSlide(i); startAuto(); }));
    }

    // ===== LIGHTBOX =====
    const overlay  = document.getElementById('lightboxOverlay');
    const lbImg    = document.getElementById('lightboxImg');
    const lbCap    = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn  = document.getElementById('lightboxPrev');
    const nextBtn  = document.getElementById('lightboxNext');

    if (!overlay) return;

    let galleryImages = [];
    let lbIndex = 0;

    function buildGallery() {
        galleryImages = [];
        document.querySelectorAll('.gallery-grid figure').forEach(fig => {
            const img = fig.querySelector('img');
            const cap = fig.querySelector('figcaption');
            if (img) galleryImages.push({ src: img.src, alt: img.alt, caption: cap ? cap.textContent : img.alt });
        });
    }

    function openLightbox(index) {
        buildGallery();
        if (!galleryImages.length) return;
        lbIndex = ((index % galleryImages.length) + galleryImages.length) % galleryImages.length;
        lbImg.src = galleryImages[lbIndex].src;
        lbImg.alt = galleryImages[lbIndex].alt;
        lbCap.textContent = galleryImages[lbIndex].caption;
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        lbImg.src = '';
    }

    // Click su gallery grid
    document.querySelectorAll('.gallery-grid figure').forEach((fig, i) => {
        fig.addEventListener('click', () => openLightbox(i));
    });

    // Click su slideshow
    document.querySelectorAll('.slide img').forEach(img => {
        img.addEventListener('click', function() {
            buildGallery();
            const idx = galleryImages.findIndex(g => g.src === this.src);
            openLightbox(idx >= 0 ? idx : 0);
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(lbIndex - 1); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(lbIndex + 1); });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('open')) return;
        if (e.key === 'Escape')     closeLightbox();
        if (e.key === 'ArrowLeft')  openLightbox(lbIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
    });
});
