// ========== ФОРМА И МОДАЛЬНОЕ ОКНО ==========
const form = document.getElementById('bookingForm');
const modal = document.getElementById('modal');

if (form && modal) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();

    if (name.length < 2) {
      alert('Пожалуйста, введите ваше имя');
      return;
    }
    
    if (phone.length < 5) {
      alert('Пожалуйста, введите номер телефона');
      return;
    }

    // Открываем модалку
    modal.classList.add('is-open');
    form.reset();
  });

  // Закрытие модалки
  modal.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', () => {
      modal.classList.remove('is-open');
    });
  });
}

// ========== ПЛАВНЫЙ СКРОЛЛ ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});