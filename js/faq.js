export function initFaq() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length === 0) return;

  const triggers = Array.from(document.querySelectorAll('.faq-trigger'));

  function closeAllExcept(targetItem) {
    faqItems.forEach((item) => {
      if (item !== targetItem) {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-icon');
        if (trigger && content) {
          trigger.setAttribute('aria-expanded', 'false');
          content.classList.add('hidden');
          if (icon) icon.classList.remove('rotate-180');
        }
      }
    });
  }

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');
    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Đóng các mục khác (Mỗi lúc chỉ mở đúng 1 mục)
      if (!isExpanded) {
        closeAllExcept(item);
      }

      // Đổi trạng thái mục hiện tại
      const nextState = !isExpanded;
      trigger.setAttribute('aria-expanded', String(nextState));
      content.classList.toggle('hidden', !nextState);
      if (icon) {
        icon.classList.toggle('rotate-180', nextState);
      }
    });
  });

  // Điều hướng bằng bàn phím (ArrowUp, ArrowDown, Home, End)
  triggers.forEach((trigger, index) => {
    trigger.addEventListener('keydown', (e) => {
      let targetIndex = -1;
      if (e.key === 'ArrowDown') {
        targetIndex = (index + 1) % triggers.length;
      } else if (e.key === 'ArrowUp') {
        targetIndex = (index - 1 + triggers.length) % triggers.length;
      } else if (e.key === 'Home') {
        targetIndex = 0;
      } else if (e.key === 'End') {
        targetIndex = triggers.length - 1;
      }

      if (targetIndex !== -1) {
        e.preventDefault();
        triggers[targetIndex].focus();
      }
    });
  });
}
