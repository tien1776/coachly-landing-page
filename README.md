# Coachly Landing Page

Landing page cho thương hiệu coaching & tư vấn doanh nghiệp Coachly, xây bằng React và CSS thuần. Giao diện lấy cảm hứng từ shot [Coachly Business Consulting Website Design](https://dribbble.com/shots/27977177-Coachly-Business-Consulting-Website-Design) trên Dribbble.

Dự án có hai ngôn ngữ **Tiếng Việt / English**, chuyển ngay trên trang và ghi nhớ lựa chọn của người dùng.

## Tính năng

- Hero slider ảnh nền, thanh chọn slide, menu desktop có dropdown và menu mobile.
- Bố cục responsive từ 320px đến màn hình lớn.
- Chuyển đổi song ngữ VI/EN cho toàn bộ nội dung, aria-label, placeholder và alt text; lưu lựa chọn vào `localStorage`.
- Các khối nội dung: logo strip, statement, ribbon chạy chữ, workshop, insight, principle cards, dashboard "What we bring", success stories, pricing và form liên hệ.
- Form liên hệ có kiểm tra dữ liệu phía client (bắt buộc tên, email hợp lệ) và thông báo thành công.
- Tôn trọng `prefers-reduced-motion`, có skip link và focus-visible rõ ràng.

## Công nghệ

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- CSS thuần (`src/styles.css`)
- [Lucide React](https://lucide.dev/) cho icon
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) qua `@fontsource`, có subset tiếng Việt

## Chạy dự án

Yêu cầu Node.js 20+.

```bash
npm install
npm run dev      # chạy dev server
npm run build    # build bản production vào dist/
npm run preview  # xem thử bản build
```

Dev server mặc định chạy tại `http://127.0.0.1:5173` (nếu cổng bận, Vite tự chọn cổng khác).

## Cấu trúc

```text
├─ index.html
├─ public/
│  ├─ favicon.svg
│  └─ images/          # ảnh hero, workshop, insight, avatar...
└─ src/
   ├─ App.jsx          # toàn bộ landing page và các component nhỏ
   ├─ i18n.jsx         # từ điển VI↔EN và cơ chế dịch giao diện
   ├─ main.jsx         # entry point, import font
   └─ styles.css       # design system, layout, responsive
```

## Ghi chú

- Đây là **demo**: form liên hệ không gửi dữ liệu đi đâu và không lưu trữ gì (được ghi rõ ngay trên form).
- Ảnh minh họa được tải từ [Pexels](https://www.pexels.com/) và lưu cục bộ trong `public/images/`.
- Dự án là bản thiết kế học tập dựa trên shot Dribbble, không phải website chính thức của Coachly và không có liên kết với thương hiệu này.
- `node_modules/` và `dist/` không được đưa vào git (xem `.gitignore`).
