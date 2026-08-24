import { initNav, initNavbarScroll, initToTop } from './nav.js';
import { initTheme } from './theme.js';
import { initFaq } from './faq.js';
import { initPricingToggle } from './pricing.js';
import { initTestimonialSlider } from './slider.js';
import { initScrollReveal } from './reveal.js';
import { initCounterAnimation, initCopyPromo } from './interactive.js';

// Khởi tạo các tính năng khi trang tải xong
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initNavbarScroll();
  initToTop();
  initFaq();
  initPricingToggle();
  initTestimonialSlider();
  initScrollReveal();
  initCounterAnimation();
  initCopyPromo();
});