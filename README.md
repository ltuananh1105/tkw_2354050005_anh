# Create CV — Nền Tảng Tạo CV Chuẩn ATS

> Dự án môn học **Thực hành Thiết kế Web (TKW)**  
> **Sinh viên thực hiện**: Lê Tuấn Anh  
> **Mã số sinh viên**: 2354050005  
> **Chủ đề**: Tạo CV (Create CV)  
> **Trang web trực tuyến (GitHub Pages)**: [https://ltuananh1105.github.io/tkw_2354050005_anh/](https://ltuananh1105.github.io/tkw_2354050005_anh/)

---

## 🌐 Các trang trong dự án

1. **Trang chủ (`index.html`)**: Giới thiệu nền tảng với 10 section chuẩn Semantic HTML, Hero, Tính năng, Cách hoạt động (3 bước tuần tự), Mẫu CV, Cảm nhận người dùng (`<figure>`/`<blockquote>`), Bảng so sánh với Word, Bảng giá, FAQ và CTA.
2. **Trang Bảng giá (`pricing.html`)**: Chi tiết 3 gói cước (Miễn phí, Pro, Nhóm), bảng đối chiếu tính năng nâng cao (responsive table không cuộn ngang trên mobile) và giải đáp thắc mắc thanh toán.
3. **Trang Liên hệ & Hỗ trợ (`contact.html`)**: Biểu mẫu gửi câu hỏi hỗ trợ (Tab index chuẩn, label thật cho từng ô, focus rõ ràng) và thông tin hotline, email, địa chỉ văn phòng.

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

### 3. Danh sách Components (`@layer components`)

1. `.section`: Container chuẩn responsive, padding nhịp nhàng giữa các màn hình.
2. `.eyebrow`: Thẻ nhãn chữ hoa phong cách hiện đại.
3. `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-lg`: Hệ thống nút bấm đồng bộ, hỗ trợ focus và hover transition.
4. `.card`: Khối nội dung có viền border và bo góc `rounded-card` (15px).
5. `.badge`: Huy hiệu phân loại tròn trịa `rounded-pill`.
6. `.form-group` & `.form-input`: Ô nhập liệu chuẩn accessibility, focus-visible với viền màu brand.
7. `.feature`: Tiêu đề khối tính năng nổi bật.
8. `.ticket`: Khối preview CV viền răng cưa thẩm mỹ.
9. `.to-top`: Nút cuộn nhanh lên đầu trang tự động ẩn/hiện bằng `IntersectionObserver`.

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

---

## 📸 So sánh Thiết kế (Figma vs Live Website)

- **Đồng bộ Token**: Toàn bộ kích thước, khoảng cách và màu sắc trong Figma đã được chuyển đổi chính xác sang Tailwind v4 Theme Tokens.
- **Tương thích Responsive**: Khớp hoàn toàn từ màn hình nhỏ nhất (360px) đến máy tính bàn (1440px+), không xảy ra hiện tượng tràn màn hình ngang.
- **Dark Mode mượt mà**: Chuyển đổi một chạm, lưu trạng thái vào `localStorage` và tự động nhận diện chế độ hệ thống người dùng (`prefers-color-scheme`).