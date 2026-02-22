// main.js
document.addEventListener('DOMContentLoaded', () => {
  // =========================
  // Mobile menu toggle
  // =========================
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.querySelector('.nav-menu');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link =>
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navMenu?.classList.remove('active');
    })
  );

  // =========================
  // Modal
  // =========================
  const accessBtn = document.getElementById('access-btn');
  const accessModal = document.getElementById('access-modal');
  const closeModal = document.getElementById('close-modal');

  accessBtn?.addEventListener('click', () => accessModal?.classList.add('active'));
  closeModal?.addEventListener('click', () => accessModal?.classList.remove('active'));
  accessModal?.addEventListener('click', e => {
    if (e.target === accessModal) accessModal.classList.remove('active');
  });

  // =========================
  // Reviews slider
  // =========================
  const reviewCards = document.querySelectorAll('.review-card');
  const prevBtn = document.getElementById('prev-review');
  const nextBtn = document.getElementById('next-review');
  const dots = document.querySelectorAll('.dot');
  let currentReview = 0;

  const showReview = index => {
    reviewCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    reviewCards[index]?.classList.add('active');
    dots[index]?.classList.add('active');
    currentReview = index;
  };

  const prevReview = () => showReview((currentReview - 1 + reviewCards.length) % reviewCards.length);
  const nextReview = () => showReview((currentReview + 1) % reviewCards.length);

  prevBtn?.addEventListener('click', prevReview);
  nextBtn?.addEventListener('click', nextReview);
  dots.forEach((dot, index) => dot.addEventListener('click', () => showReview(index)));

  // Auto slide
  setInterval(nextReview, 5000);

  // =========================
  // Form submission
  // =========================
  const accessForm = document.querySelector('.access-form');
  accessForm?.addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(accessForm);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || '';

    console.log({ name, email, phone });
    alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
    accessModal?.classList.remove('active');
    accessForm.reset();
  });

  // =========================
  // Smooth scrolling
  // =========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor =>
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    })
  );

  // =========================
  // Header scroll effect
  // =========================
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.scrollY > 100) {
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
      header.style.backdropFilter = 'blur(10px)';
    } else {
      header.style.backgroundColor = 'var(--white)';
      header.style.backdropFilter = 'none';
    }
  });
});