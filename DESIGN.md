# HUST Lab Finder, hệ thống giao diện (Material Design 3)

Giao diện xây dựng trên nền Material UI (`@mui/material`) theo ngôn ngữ **Material Design 3 (MD3)** cho danh bạ học thuật: bề mặt tonal sáng kết hợp đường viền mảnh, thang bo góc MD3 rõ ràng và không lạm dụng bóng đổ ở trạng thái nghỉ.

## Màu sắc, chữ và hình khối

| Vai trò | Giá trị |
| --- | --- |
| Mực chính và nền tối | `#0B2537` |
| Điểm nhấn trên nền tối | `#E7BB7C` |
| Điểm nhấn đậm trên nền sáng | `#854D0E` |
| Chữ phụ | `#435562` |
| Nền giấy ấm | `#F5F5F1` |
| Bề mặt nội dung | `#FFFFFF` |
| Bề mặt tonal | `#EAF0F4` |
| Đường viền mảnh (outline) | `#D3DADD` |

Plus Jakarta Sans dùng cho tiêu đề; Inter dùng cho văn bản, điều hướng và biểu mẫu. Cả hai font lưu cục bộ trong `public/fonts`.

- **Tỷ lệ chữ:** 5 cấp thị giác chính gồm `h1` (`clamp(2.5rem, 5.2vw, 4.25rem)`), `h2` (`clamp(1.75rem, 2.8vw, 2.25rem)`), `h3` (`1.25rem`), văn bản chạy (`1rem`) và nhãn phụ (`0.875rem`). Các variant `subtitle1`/`subtitle2` xuất thẻ `<p>` để không phá vỡ thứ tự heading `h1` tới `h3`. Không dùng chữ dưới 14px; văn bản chạy giữ độ rộng tối đa khoảng 60ch.
- **Thang bo góc MD3:** nút và chip dạng pill (`999px`), hộp thoại và ảnh hero (`24px`), thẻ hồ sơ và khối nội dung (`20px`), accordion và ảnh khuôn viên (`16px`), ô nhập và cảnh báo (`14px`), tooltip (`10px`).
- **Hình ảnh:** kết hợp ảnh sinh viên thực hành và 4 ảnh khuôn viên, phòng lab thật của ĐHBK Hà Nội từ Wikimedia Commons, gắn liên kết nguồn đầy đủ ở chân trang.
- **Chuyển động và trợ năng:** tôn trọng `prefers-reduced-motion`, có liên kết bỏ qua điều hướng, focus ring rõ và thứ tự heading liên tục từ `h1` tới `h3`.

Token giao diện khai báo tại `src/theme/theme.ts`, CSS nền tại `src/app/globals.css` và bản mô tả JSON tại `.impeccable/design.json`.
