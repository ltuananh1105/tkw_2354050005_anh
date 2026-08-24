// Bài tập về nhà Buổi 4: Tương tác tự chọn
// 1. Animated Counter (Đếm số khi cuộn tới)
export function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-counter-target]');
  if (counters.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-counter-target'), 10);
    const suffix = counter.getAttribute('data-counter-suffix') || '';
    if (isNaN(target)) return;

    if (reduceMotion) {
      counter.textContent = `${new Intl.NumberFormat('vi-VN').format(target)}${suffix}`;
      return;
    }

    const duration = 1500; // 1.5 giây
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easeProgress * target);

      counter.textContent = `${new Intl.NumberFormat('vi-VN').format(currentVal)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = `${new Intl.NumberFormat('vi-VN').format(target)}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  counters.forEach((c) => observer.observe(c));
}

// 2. Copy Mã Ưu Đãi với phản hồi trực quan
export function initCopyPromo() {
  const copyBtns = document.querySelectorAll('[data-copy-promo]');
  if (copyBtns.length === 0) return;

  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.getAttribute('data-copy-promo');
      if (!code) return;

      try {
        await navigator.clipboard.writeText(code);
        const originalText = btn.textContent;
        btn.textContent = 'Đã sao chép! ✓';
        btn.classList.add('bg-brand-700');

        setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove('bg-brand-700');
        }, 2000);
      } catch {
        // Fallback nếu không được cấp quyền clipboard
        const input = document.createElement('input');
        input.value = code;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
    });
  });
}
