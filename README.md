# Create CV — Nền Tảng Tạo CV Chuẩn ATS

> Dự án môn học **Thực hành Thiết kế Web (TKW)**  
> **Sinh viên thực hiện**: Lê Tuấn Anh  
> **Mã số sinh viên**: 2354050005  
> **Chủ đề**: Tạo CV (Create CV)  
> **Trang web trực tuyến (GitHub Pages)**: [https://ltuananh1105.github.io/tkw_2354050005_anh/](https://ltuananh1105.github.io/tkw_2354050005_anh/)

---

## 🌐 Các trang trong dự án

1. **Trang chủ (`index.html`)**: Giới thiệu nền tảng với 10 section chuẩn Semantic HTML, Hero, Tính năng, Cách hoạt động (3 bước tuần tự), Mẫu CV, Cảm nhận người dùng (`<figure>`/`<blockquote>`), Bảng so sánh với Word, Bảng giá, FAQ và CTA.
2. **Trang Bảng giá (`pricing.html`)**: Chi tiết 3 gói cước (Miễn phí, Pro, Nhóm), công tắc chuyển đổi Tháng/Năm giảm 20%, bảng đối chiếu tính năng nâng cao và giải đáp thắc mắc thanh toán.
3. **Trang Liên hệ & Hỗ trợ (`contact.html`)**: Biểu mẫu gửi câu hỏi hỗ trợ (Tab index chuẩn, label thật cho từng ô, focus rõ ràng) và thông tin hotline, email, địa chỉ văn phòng.

---

## ⚡ Các tính năng JavaScript (Buổi 4)

1. **Menu mobile**: Có `aria-expanded`, đóng/mở mượt mà, hỗ trợ đóng nhanh bằng phím `ESC` và khi click ra ngoài.
2. **Navbar trạng thái cuộn**: Sử dụng `IntersectionObserver` với phần tử mốc `#nav-sentinel` để tự động thêm hiệu ứng bóng đổ và viền khi người dùng cuộn trang.
3. **Accordion FAQ (Single Open)**: Mỗi lúc chỉ mở đúng 1 mục câu hỏi, tự động thu gọn các mục khác, hỗ trợ điều hướng hoàn toàn bằng bàn phím (`ArrowUp`, `ArrowDown`, `Home`, `End`).
4. **Dark Mode không nháy trắng**: Nhớ trạng thái qua `localStorage`, tự động phát hiện `prefers-color-scheme`, tích hợp script chặn FOUC ngay tại `<head>`.
5. **Công tắc giá Tháng / Năm**: Tính toán và chuyển đổi số tiền tức thì, định dạng chuẩn tiền tệ Việt Nam bằng `new Intl.NumberFormat('vi-VN')`.
6. **Slider cảm nhận tự viết**: Có thuộc tính `inert` và `aria-hidden` cho các slide đang ẩn để chống focus nhầm, hỗ trợ phím mũi tên `ArrowLeft` / `ArrowRight`.
7. **Hiệu ứng cuộn lộ dần (Scroll Reveal)**: Tự động hiện mượt mà các khối nội dung khi cuộn tới bằng `IntersectionObserver`, tự động tắt khi người dùng bật `prefers-reduced-motion`.

---

## 💡 Tương tác tự chọn & Giá trị thực tế (Bài tập về nhà Buổi 4)

- **1. Hiệu ứng đếm số tự động khi cuộn tới (`Animated Counter`)**: Giúp người dùng ngay lập tức nắm bắt và ấn tượng với các chỉ số đo lường độ tin cậy của nền tảng (15.000+ CV, 100% chuẩn ATS, 10 phút hoàn thành, 82% gọi phỏng vấn) thay vì đọc số liệu tĩnh khô khan.
- **2. Nút sao chép mã ưu đãi sinh viên 1-click (`Copy Promo Code`)**: Giúp các bạn học sinh - sinh viên copy ngay mã giảm giá `SINHVIEN2026` với phản hồi trực quan "Đã sao chép! ✓", loại bỏ hoàn toàn thao tác gõ tay hoặc nhớ mã dễ sai sót khi thanh toán.
- **3. Tôn trọng khả năng tiếp cận (`Accessibility & Reduced Motion`)**: Tất cả hiệu ứng đếm số và animation đều tự động hiển thị tĩnh ngay lập tức nếu trình duyệt kích hoạt chế độ giảm chuyển động, tránh gây khó chịu cho người dùng nhạy cảm thị giác.

---

## 🎨 Hệ thống Design Tokens & Dark Mode

### 1. Bảng màu (Color Palette)

- **Màu thương hiệu chính (Brand)**:
  - `--color-brand-50`: `#edf9ff`
  - `--color-brand-100`: `#d6f2ff`
  - `--color-brand-600`: `#0994ff`
  - `--color-brand-700`: `#037ef3`
  - `--color-brand-900`: `#0f5599`
- **Màu nhấn (Accent)**:
  - `--color-accent-300`: `#f6b29a`
  - `--color-accent-500`: `#e07a5f`
  - `--color-accent-700`: `#a4452c`
- **Màu ngữ cảnh (Tự động thích ứng Light / Dark Mode qua CSS Variables)**:
  - `--color-ink`: `#18181b` (Light) / `#f4f4f5` (Dark)
  - `--color-muted`: `#71717a` (Light) / `#a1a1aa` (Dark)
  - `--color-line`: `#e4e4e7` (Light) / `#27272a` (Dark)
  - `--color-surface`: `#fffdf9` (Light) / `#09090b` (Dark)
  - `--color-surface-alt`: `#f8f4ee` (Light) / `#18181b` (Dark)

### 2. Phông chữ (Typography)

- `--font-display`: `"Montserrat", "Inter", system-ui, sans-serif`
- `--font-body`: `"Inter", system-ui, sans-serif`

### 3. Cấu trúc Module JavaScript (`/js/`)

- `main.js`: File khởi tạo tổng, import và chạy các module.
- `nav.js`: Xử lý menu mobile, trạng thái navbar cuộn và nút to-top.
- `theme.js`: Chuyển đổi Dark / Light mode và đồng bộ localStorage.
- `faq.js`: Accordion FAQ single-open với keyboard support.
- `pricing.js`: Toggle tháng / năm với `Intl.NumberFormat('vi-VN')`.
- `slider.js`: Slider cảm nhận có `inert` và chuyển slide.
- `reveal.js`: Hiệu ứng cuộn lộ dần với IntersectionObserver.
- `interactive.js`: Animated counter và copy voucher giảm giá.

---

## 🛠 Hướng dẫn chạy và phát triển cục bộ

1. **Cài đặt thư viện**:
   ```bash
   npm install
   ```

2. **Chạy server biên dịch Tailwind CSS (Watcher)**:
   ```bash
   npm run dev
   ```

3. **Build CSS tối ưu cho Production**:
   ```bash
   npm run build
   ```