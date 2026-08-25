Create CV — Nền Tảng Tạo CV Chuẩn ATS

Dự án môn học Thực hành Thiết kế Web (TKW)
Chủ đề: Tạo CV (Create CV)

---

Các tính năng JavaScript (Buổi 4)

1. Menu mobile: đóng/mở mượt mà, hỗ trợ đóng nhanh bằng phím `ESC` và khi click ra ngoài.
2. Navbar trạng thái cuộn: Sử dụng `IntersectionObserver` với phần tử mốc `#nav-sentinel` để tự động thêm hiệu ứng bóng đổ và viền khi người dùng cuộn trang.
3. Accordion FAQ (Single Open): Mỗi lúc chỉ mở đúng 1 mục câu hỏi, tự động thu gọn các mục khác, hỗ trợ điều hướng hoàn toàn bằng bàn phím (`ArrowUp`, `ArrowDown`, `Home`, `End`).
4. Đếm số khi cuộn tới: Các số liệu thống kê tăng dần khi người dùng cuộn tới khu vực, giúp họ nắm nhanh quy mô dịch vụ.
   Tương tác chỉ bắt đầu khi khu vực thống kê xuất hiện, giúp người dùng tập trung đúng thông tin đang xem.
   Hiệu ứng đếm theo thời gian giúp số liệu dễ quan sát và ghi nhớ hơn thay vì xuất hiện đột ngột.

5. Bảng màu (Color Palette)

- Màu thương hiệu chính (Brand)\*\*:
  - `--color-brand-50`: `#edf9ff`
  - `--color-brand-100`: `#d6f2ff`
  - `--color-brand-600`: `#0994ff`
  - `--color-brand-700`: `#037ef3`
  - `--color-brand-900`: `#0f5599`
- Màu nhấn (Accent)\*\*:
  - `--color-accent-300`: `#f6b29a`
  - `--color-accent-500`: `#e07a5f`
  - `--color-accent-700`: `#a4452c`
- Màu ngữ cảnh (Tự động thích ứng Light / Dark Mode qua CSS Variables)\*\*:
  - `--color-ink`: `#18181b` (Light) / `#f4f4f5` (Dark)
  - `--color-muted`: `#71717a` (Light) / `#a1a1aa` (Dark)
  - `--color-line`: `#e4e4e7` (Light) / `#27272a` (Dark)
  - `--color-surface`: `#fffdf9` (Light) / `#09090b` (Dark)
  - `--color-surface-alt`: `#f8f4ee` (Light) / `#18181b` (Dark)

2.  Phông chữ (Typography)

- `--font-display`: `"Montserrat", "Inter", system-ui, sans-serif`
- `--font-body`: `"Inter", system-ui, sans-serif`

## Nộp full project

- Demo: https://ltuananh1105.github.io/tkw_2354050005_anh/
- Repository: https://github.com/ltuananh1105/tkw_2354050005_anh
- Branch: `full-project`
