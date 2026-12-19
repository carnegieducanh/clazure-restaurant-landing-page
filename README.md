# Clazure — Landing Page nhà hàng Pháp

Landing page một trang. Bố cục theo ảnh mockup mobile 3 cột (TOP / COURSE / FLOOR) đọc nối tiếp thành một trang. Token màu và font lấy từ file "Clazure Design System.pdf". File này cùng ảnh PNG gốc được lưu ngoài dự án; khi cần xuất lại ảnh, lấy từ bản gốc đó.

**Công nghệ:** HTML5 · SCSS (Dart Sass, `@use`/`@forward`, BEM) · Vanilla JS (ES modules) · ScrollReveal (CDN) · Lenis 1.3.32 (CDN, cuộn mượt) · icon Remix Icon (inline SVG sprite).

## Chạy dự án

```bash
npm install        # cài Sass CLI (lần đầu)
npm run watch      # biên dịch SCSS khi đang code
npm run build      # biên dịch CSS nén cho production → css/main.css
```

Mở trang qua một local server (ví dụ VS Code Live Server, hoặc `npx serve .`). JavaScript dùng ES modules nên **không chạy khi mở trực tiếp file `index.html`** (`file://`). Khi đó trang vẫn hiển thị đủ nội dung, chỉ thiếu menu mobile và hiệu ứng.

## Thứ tự section

Hero (logo, Tel / コースを見る) → 特別な日に… → món theo mùa (zig-zag) → ディナーコース例 → 空間・サービスの価値 → Clazure・DINING (danh sách link) → Floor map + 4 khu vực chỗ ngồi → thông tin cửa hàng (địa chỉ, giờ mở cửa, ngày nghỉ) → footer (`#reservation`: điện thoại + nút đặt bàn, dưới cùng là hàng link 料理 / コース / フロア / 店舗情報).

Mockup chỉ có bản mobile. Bố cục tablet/desktop là phần mở rộng:
- 特別な日 chia 2 cột từ md.
- Món ăn thành bàn cờ 3 × 2.
- Danh sách khóa ăn, link và thông tin cửa hàng gói trong cột hẹp 720px.
- Phòng chia 2 cột từ md, 4 cột từ lg.

## Cấu trúc

```
index.html
assets/images/           Ảnh WebP đã tối ưu dùng cho trang (+ favicon, ảnh OG)
scss/
  abstracts/             Token (màu 2 tầng, font, cỡ chữ fluid, spacing), hàm fluid(), mixin
  base/                  Reset, style nền (body, focus, skip link, visually-hidden, reduced motion)
  components/            button, icon, section-title, course-plan, room-card
  layout/                header, footer
  sections/              hero, moments, cuisine, course, space, quick-links, floor, info
  main.scss
css/main.css             File biên dịch — không sửa trực tiếp
js/main.js               Điểm vào
js/modules/              smooth-scroll.js (Lenis + link neo), header.js (menu mobile + trạng thái khi cuộn), reveal.js (ScrollReveal)
```

## Quy ước

- Component chỉ dùng token tầng 2 (`$bg-dark`, `$text-on-dark`…), không dùng màu gốc (`$espresso-900`…).
- Font:
  - Cormorant Garamond cho chữ Latin.
  - Shippori Mincho cho tiếng Nhật.
  - Font gothic hệ thống (`$font-sans`, không tải thêm) cho phần thông tin thực dụng: danh sách link, địa chỉ, giờ mở cửa. Mockup dùng chữ không chân ở các phần này.
- Cỡ chữ: `fluid(min, max)` tăng tuyến tính từ màn hình 375px đến 1440px.
- Breakpoint mobile-first: `@include mq(md)` ≥ 768px, `@include mq(lg)` ≥ 1024px. Chỉ dùng `@include mq-below(lg)` (< 1024px) cho quy tắc riêng của mobile/tablet, hiện chỉ có việc ẩn thanh cuộn của trang (vẫn cuộn được).
- Header: ở đầu trang chỉ hiện nút menu (mobile) hoặc menu ngang (desktop), vì logo đã nằm trong hero. Logo nhỏ chỉ hiện khi đã cuộn (`header--scrolled`) hoặc khi mở menu.
- Footer luôn căn giữa. Hàng link chỉ có 4 mục (bỏ ご予約 vì footer chính là `#reservation`) để vừa một dòng từ màn hình 320px; muốn thêm link thì kiểm tra lại ở 320px.
- JavaScript chọn phần tử qua `data-*` (`data-header`, `data-nav-toggle`, `data-nav`, `data-reveal`, `data-jump-links`), không qua class dùng để style.
- Thêm icon: copy path SVG từ remixicon.com vào `<symbol>` trong sprite đầu `<body>`, dùng `<svg class="icon"><use href="#icon-…"></use></svg>`.
- Thêm hiệu ứng xuất hiện: gắn `data-reveal` vào phần tử.
- Cuộn mượt: Lenis chỉ làm mượt con lăn chuột; cảm ứng, bàn phím và kéo thanh cuộn vẫn là cuộn gốc.
  - Thông số nằm trong `js/modules/smooth-scroll.js`. Thấy nhanh thì giảm `wheelMultiplier`, đừng tăng `duration` (chỉ làm trang trôi lâu hơn sau khi thôi lăn).
  - Không dùng lại `scroll-behavior: smooth` vì nó xung đột với Lenis.
  - Link neo nằm trong vùng có `data-jump-links` (header, footer) nhảy thẳng tới section; link neo ở chỗ khác trôi mượt 1,2 giây. Cả hai đều trừ chiều cao header nhờ `scroll-padding-top` của `html`.
  - Vùng có thanh cuộn riêng (modal, danh sách) thì thêm `data-lenis-prevent`.
- Ảnh tròn của khóa ăn: ảnh thứ nhất nằm bên phải, ảnh thứ hai bên trái (`:first-of-type` / `:last-of-type` trong `_course-plan.scss`).
- Vị trí số 01–04 trên sơ đồ: biến `--x` / `--y` (phần trăm) ghi inline trên từng `.floor__badge`.

## Việc cần làm khi đưa lên production

- `og:image` → đổi sang URL tuyệt đối; bổ sung `og:url` / `canonical` khi có domain.
- Nút "コースを予約する" ở footer → URL hệ thống đặt bàn (đang trỏ `#reservation`).
- Các link 空席確認 / お問い合わせ / コースを予約する đang trỏ về footer (`#reservation`), chỗ có số điện thoại, vì chưa có trang đặt bàn.
- Ảnh thay thế: assets chưa có ảnh ghế sofa, nên mục 03 Sofa Seat đang dùng ảnh bàn cạnh cửa sổ (alt mô tả đúng ảnh). Nên thay khi có ảnh thật.
- Ngày "2026/10" của LUMIÈRE Seasonal Course lấy theo mockup — cập nhật theo thực đơn hiện hành.
