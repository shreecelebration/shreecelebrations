// ===== Init AOS =====
if (window.AOS) {
  AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
}

// ===== Navbar scroll state =====
const navbar = document.getElementById('navbar');
function updateNavbar() {
  if (!navbar) return;
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}
window.addEventListener('scroll', updateNavbar);
updateNavbar();

// ===== Mobile menu toggle =====
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    menuBtn.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => mobileMenu.classList.remove('open'))
  );
}

// ===== Ribbon divider reveal on scroll =====
const ribbons = document.querySelectorAll('.ribbon-divider');
if (ribbons.length) {
  const ribbonObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.4 });
  ribbons.forEach(r => ribbonObserver.observe(r));
}

// ===== Gallery filter =====
const filterPills = document.querySelectorAll('.filter-pill');
const galleryItems = document.querySelectorAll('.gallery-item');
filterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    filterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    const filter = pill.dataset.filter;
    galleryItems.forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.style.display = show ? '' : 'none';
    });
  });
});

// ===== Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
let currentGalleryIndex = 0;
let visibleItems = [];

function openLightbox(index) {
  visibleItems = Array.from(galleryItems).filter(i => i.style.display !== 'none');
  currentGalleryIndex = visibleItems.findIndex(i => i === galleryItems[index]) ;
  if (currentGalleryIndex < 0) currentGalleryIndex = 0;
  showLightboxImage();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function showLightboxImage() {
  const item = visibleItems[currentGalleryIndex];
  if (!item) return;
  const img = item.querySelector('img');
  lightboxImg.src = img.src.replace(/w=\d+/, 'w=1200');
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = img.alt;
}
galleryItems.forEach((item, idx) => {
  item.addEventListener('click', () => openLightbox(idx));
});
document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}
document.getElementById('lightbox-next')?.addEventListener('click', () => {
  currentGalleryIndex = (currentGalleryIndex + 1) % visibleItems.length;
  showLightboxImage();
});
document.getElementById('lightbox-prev')?.addEventListener('click', () => {
  currentGalleryIndex = (currentGalleryIndex - 1 + visibleItems.length) % visibleItems.length;
  showLightboxImage();
});
document.addEventListener('keydown', (e) => {
  if (!lightbox?.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') document.getElementById('lightbox-next')?.click();
  if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev')?.click();
});

// ===== Testimonial slider =====
const testiTrack = document.getElementById('testi-track');
const testiSlides = document.querySelectorAll('.testi-slide');
let testiIndex = 0;
function goToTesti(i) {
  if (!testiTrack || !testiSlides.length) return;
  testiIndex = (i + testiSlides.length) % testiSlides.length;
  testiTrack.style.transform = `translateX(-${testiIndex * 100}%)`;
  document.querySelectorAll('.testi-dot').forEach((d, idx) => {
    d.classList.toggle('bg-[var(--gold)]', idx === testiIndex);
    d.classList.toggle('bg-[var(--gold-soft)]', idx !== testiIndex);
  });
}
document.getElementById('testi-next')?.addEventListener('click', () => goToTesti(testiIndex + 1));
document.getElementById('testi-prev')?.addEventListener('click', () => goToTesti(testiIndex - 1));
document.querySelectorAll('.testi-dot').forEach((dot, idx) => dot.addEventListener('click', () => goToTesti(idx)));
if (testiSlides.length) {
  setInterval(() => goToTesti(testiIndex + 1), 6000);
}



// ===== Footer year =====
document.querySelectorAll('.current-year').forEach(el => {
  el.textContent = new Date().getFullYear();
});
