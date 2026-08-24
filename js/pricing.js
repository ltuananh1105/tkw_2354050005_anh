export function initPricingToggle() {
  const toggleBtn = document.getElementById('pricing-toggle');
  if (!toggleBtn) return;

  const priceFormatter = new Intl.NumberFormat('vi-VN');

  // Cấu hình giá
  const plans = [
    {
      id: 'price-free',
      monthly: 0,
      yearly: 0,
    },
    {
      id: 'price-pro',
      monthly: 49000,
      yearly: 39000, // Tiết kiệm 20% khi trả theo năm
    },
    {
      id: 'price-team',
      monthly: 99000,
      yearly: 79000, // Tiết kiệm 20% khi trả theo năm
    },
  ];

  function updatePrices(isYearly) {
    toggleBtn.setAttribute('aria-checked', String(isYearly));

    // Cập nhật trạng thái visual của toggle switch
    const switchThumb = toggleBtn.querySelector('.toggle-thumb');
    if (switchThumb) {
      switchThumb.classList.toggle('translate-x-6', isYearly);
    }

    const monthLabel = document.getElementById('label-monthly');
    const yearLabel = document.getElementById('label-yearly');
    if (monthLabel && yearLabel) {
      monthLabel.classList.toggle('text-brand-600', !isYearly);
      monthLabel.classList.toggle('font-bold', !isYearly);
      yearLabel.classList.toggle('text-brand-600', isYearly);
      yearLabel.classList.toggle('font-bold', isYearly);
    }

    // Cập nhật giá từng gói bằng Intl.NumberFormat('vi-VN')
    plans.forEach((plan) => {
      const priceEl = document.getElementById(plan.id);
      if (!priceEl) return;

      const amount = isYearly ? plan.yearly : plan.monthly;
      const formatted = priceFormatter.format(amount);

      // Cập nhật text an toàn
      const unitSpan = priceEl.querySelector('.price-unit');
      priceEl.firstChild.textContent = `${formatted} đ`;
      if (unitSpan) {
        unitSpan.textContent = isYearly ? '/tháng (trả theo năm)' : '/tháng';
      }
    });
  }

  // Khởi tạo ban đầu (Mặc định: Theo tháng)
  updatePrices(false);

  // Lắng nghe sự kiện click & bàn phím (Space / Enter)
  toggleBtn.addEventListener('click', () => {
    const isCurrentlyYearly = toggleBtn.getAttribute('aria-checked') === 'true';
    updatePrices(!isCurrentlyYearly);
  });

  toggleBtn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      const isCurrentlyYearly = toggleBtn.getAttribute('aria-checked') === 'true';
      updatePrices(!isCurrentlyYearly);
    }
  });
}
