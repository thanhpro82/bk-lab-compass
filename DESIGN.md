# HUST Lab Finder, hệ thống giao diện

Giao diện xây dựng theo hướng danh bạ học thuật gọn, phẳng, tách khối bằng cấp độ màu nền và khoảng trắng thay vì khung viền 1px hay bóng đổ trang trí.

## Màu sắc, chữ và hình khối

| Vai trò | Giá trị |
| --- | --- |
| Mực chính và nền tối | `#0B2537` |
| Điểm nhấn trên nền tối | `#E7BB7C` |
| Điểm nhấn đậm trên nền sáng | `#854D0E` |
| Chữ phụ | `#435562` |
| Nền đá chính | `#F3F5F7` |
| Bề mặt nội dung | `#FFFFFF` |
| Bề mặt phụ | `#E6ECF0` |
| Đường kẻ bảng và ô nhập | `#C9D3DA` |

Plus Jakarta Sans dùng cho tiêu đề; Inter dùng cho văn bản, điều hướng và biểu mẫu. Cả hai font lưu cục bộ trong `public/fonts`.

- **Tỷ lệ chữ:** 5 cấp thị giác chính gồm `h1` (`clamp(2.5rem, 5.2vw, 4.25rem)`), `h2` (`clamp(1.75rem, 2.8vw, 2.25rem)`), `h3` (`1.25rem`), văn bản chạy (`1rem`) và nhãn phụ (`0.875rem`). Các variant `subtitle1`/`subtitle2` xuất thẻ `<p>` để không phá vỡ thứ tự heading `h1` tới `h3`. Không dùng chữ dưới 14px; văn bản chạy giữ độ rộng tối đa khoảng 60ch.
- **Hình khối:** thẻ hồ sơ, khối nội dung và ảnh dùng góc vuông (`0px`); nút và ô nhập bo `2px`. Không dùng bóng đổ ở trạng thái nghỉ, không dùng viền 1px quanh thẻ hay thanh phân cách trang trí.
- **Hình ảnh:** kết hợp ảnh sinh viên thực hành và 4 ảnh khuôn viên, phòng lab thật của ĐHBK Hà Nội từ Wikimedia Commons, ghi nguồn đầy đủ ở chân trang.
- **Chuyển động và trợ năng:** tôn trọng `prefers-reduced-motion`, có liên kết bỏ qua điều hướng, focus ring rõ và thứ tự heading liên tục từ `h1` tới `h3`.

Token giao diện khai báo tại `src/theme/theme.ts`, CSS nền tại `src/app/globals.css` và bản mô tả JSON tại `.impeccable/design.json`.
