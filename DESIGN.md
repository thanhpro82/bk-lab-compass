---
name: HUST Lab Finder — Technical Editorial
description: Hệ thống Technical Editorial (Weamis) cho cổng khám phá phòng thí nghiệm & hỏi đáp ẩn danh HUST.
colors:
  navy: "#0B2537"
  gold: "#E7BB7C"
  gold-interactive: "#854D0E"
  body: "#52616B"
  white: "#FFFFFF"
  paper: "#F5F5F1"
  hairline: "#D3DADD"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "76px"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "46px"
    fontWeight: 600
    lineHeight: 1.18
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
    fontWeight: 600
  navigation:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 600
rounded:
  input: "3px"
  card: "0px"
  navigation: "100px"
spacing:
  header: "80px"
  sticky: "112px"
  section: "104px"
components:
  hero-button:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    rounded: "{rounded.input}"
    padding: "14px 22px"
  form-button:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    rounded: "{rounded.input}"
    padding: "16px"
  text-input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.input}"
    padding: "12px 16px"
---

# Design system: Weamis — Technical Editorial (HUST Lab Finder)

## Direction and sources

Technical Editorial: bố cục bất đối xứng, tiêu đề ở cột trái và nội dung ở cột phải, phân tách bằng đường kẻ 1px. Trên desktop, tiêu đề section có thể sticky với `lg:top-28` (112px), nằm dưới header cố định 80px. Mobile đọc theo một cột, không sticky. Hero và section bắt đầu trực tiếp bằng tiêu đề; bỏ toàn bộ dòng nhãn chỉ mục trang trí kiểu `01 Technology services` (`section-index`).

Nguồn triển khai: `src/styles/editorial.css`, `src/app/globals.css`, `src/styles/local-fonts.css`; các khối tương tác dùng `src/components/editorial/`.

## Typography and casing

Inter cho nội dung; Plus Jakarta Sans cho tiêu đề, tự lưu tại `public/fonts`, có đủ glyph tiếng Việt. H1/H2/H3 dùng sentence case, line-height 1.18, không thấp hơn 1.15; không dùng `capitalize` hay `uppercase` trên heading. Tên riêng và acronym giữ cách viết chuẩn: HUST, AI, Robot, FAQ, Q&A.

Không dùng nhãn uppercase có số phía trên tiêu đề section/hero. Số `01, 02…` trong danh sách, quy trình và điều hướng dùng `tabular-nums`. Nhãn form hiện rõ, placeholder chỉ gợi ý.

## Color, shape and layout

Navy `#0B2537` làm mực chính và nền tương phản; white/paper làm nền nội dung. Gold `#E7BB7C` dành cho CTA, dấu active và phản hồi tương tác; ngoại lệ trang trí là các capsule Antigravity theo cấu hình đã duyệt. Gold đậm `#854D0E` dành cho chi tiết trên nền sáng. Chữ trên gold dùng navy. Không dùng gradient gold mờ, glow, thẻ bo góc lớn kèm shadow, hoặc icon trong ô vuông nền nhạt.

Container tối đa 1376px gồm padding 48px desktop, 28px tablet, 20px mobile. Section padding dọc 104px desktop, 72px tablet, 56px mobile. Grid chia khoảng 4/8, gap 80px desktop. Border `#D3DADD` 1px ngăn hàng/section; trên nền tối dùng white 19%. CTA và form bo 3px; pill chỉ dành cho điều hướng. Không có shadow trang trí.

## Components and motion

- Header 80px: logo SVG `labhust` trên nền trong suốt, chữ đen trên header trắng; footer dùng cùng biểu tượng với chữ trắng trên nền navy. PillNav có hiệu ứng hover lan từ vị trí con trỏ trên thiết bị fine pointer.
- Hero giữ chữ/CTA cố định, luân phiên ba ảnh phòng thí nghiệm mỗi 6 giây. Ảnh kế tiếp trượt từ phải sang trái phủ lên ảnh trước trong 700ms.
- Lenis + GSAP ticker: `smoothWheel: true`, `syncTouch: false`, `lerp: 0.1`.
- Magnet: chỉ `(hover: hover) and (pointer: fine)`, dịch chuyển tối đa 6px/5px.
- FAQ là hàng hairline, nút `aria-expanded/aria-controls`; dấu cộng xoay 180 độ với easing tăng rồi giảm tốc, đồng thời nét dọc thu lại thành dấu trừ; GSAP animate chiều cao 450ms với `power3.out`.
- Antigravity dùng chuyển động `reference-flow` WebGL2 capsule `#0B2537`/`#E7BB7C` phía sau các vùng trắng được đánh dấu `data-antigravity-surface`.
