export function initNav() {
  const toggle = document.querySelector('[aria-controls="nav-mobile"]');
  const menu = document.getElementById('nav-mobile');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    document.body.classList.toggle('overflow-hidden', open);
  }

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Đóng khi bấm phím ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Đóng khi click ra ngoài header
  document.addEventListener('click', (e) => {
    if (!isOpen()) return;
    if (e.target.closest('header')) return;
    setOpen(false);
  });

  // Đóng khi màn hình mở rộng lên desktop
  const desktop = window.matchMedia('(min-width: 1024px)');
  desktop.addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });

  // Đóng khi click vào bất kỳ liên kết nào trong menu
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
}

// 2. Navbar đổi trạng thái khi cuộn dùng IntersectionObserver
export function initNavbarScroll() {
  const header = document.querySelector('header');
  const sentinel = document.getElementById('nav-sentinel');
  if (!header || !sentinel) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      // Khi sentinel trôi khỏi màn hình (entry.isIntersecting = false) -> trang đã cuộn
      const scrolled = !entry.isIntersecting;
      header.classList.toggle('shadow-md', scrolled);
      header.classList.toggle('py-1', scrolled);
    },
    { threshold: [0] }
  );
  observer.observe(sentinel);
}

// Nút cuộn lên đầu trang
export function initToTop() {
  const btn = document.getElementById('nut-len-dau');
  const sentinel = document.getElementById('nav-sentinel');
  if (!btn || !sentinel) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      btn.classList.toggle('is-visible', !entry.isIntersecting);
    },
    { rootMargin: '300px 0px 0px 0px' }
  );
  observer.observe(sentinel);

  btn.addEventListener('click', () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: reduce ? 'auto' : 'smooth',
    });
  });
}