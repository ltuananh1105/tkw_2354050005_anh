export function initTestimonialSlider() {
  const slider = document.getElementById('testimonial-slider');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.testimonial-slide'));
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const dotsContainer = document.getElementById('slider-dots');

  if (slides.length <= 1) return;

  let currentIndex = 0;

  // Tạo các dot indicators nếu có container
  let dots = [];
  if (dotsContainer) {
    dotsContainer.textContent = ''; // Xóa sạch an toàn
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className =
        'h-3 w-3 rounded-full transition-all duration-200 bg-line hover:bg-brand-600 focus-visible:outline-2 focus-visible:outline-brand-600';
      dot.setAttribute('aria-label', `Xem đánh giá số ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
      dots.push(dot);
    });
  }

  function updateSlideState() {
    slides.forEach((slide, idx) => {
      const isActive = idx === currentIndex;

      if (isActive) {
        slide.classList.remove('hidden');
        slide.removeAttribute('inert');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.classList.add('hidden');
        slide.setAttribute('inert', '');
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    // Cập nhật dots
    dots.forEach((dot, idx) => {
      const isActive = idx === currentIndex;
      dot.classList.toggle('bg-brand-600', isActive);
      dot.classList.toggle('w-8', isActive);
      dot.classList.toggle('bg-line', !isActive);
      dot.classList.toggle('w-3', !isActive);
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
    });
  }

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    updateSlideState();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
  }

  // Điều khiển bằng phím mũi tên khi focus vào vùng slider
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    }
  });

  // Khởi tạo ban đầu
  updateSlideState();
}
