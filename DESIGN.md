# HUST Lab Finder — giao diện demo

Giao diện giữ bố cục của bản ứng dụng đầu tiên: thanh đầu trang và tiến trình bốn bước, hero chữ/ảnh hai cột, tìm kiếm với bộ lọc lĩnh vực, lưới thẻ lab, trang chi tiết hai cột và màn hình câu hỏi tập trung ở giữa. Trên màn hình nhỏ, các cột xếp dọc và tiến trình cuộn ngang.

## Màu, chữ và hình khối

Chỉ lấy hệ màu, font và độ bo từ tham chiếu Weamis tại `C:\Users\ducnq\Code\weamis-monorepo\.impeccable\design.json` và `DESIGN.md` của dự án đó:

| Vai trò                     | Giá trị   |
| --------------------------- | --------- |
| Mực chính / nền tối         | `#0B2537` |
| Điểm nhấn                   | `#E7BB7C` |
| Điểm nhấn đậm trên nền sáng | `#854D0E` |
| Chữ phụ                     | `#52616B` |
| Nền giấy                    | `#F5F5F1` |
| Đường kẻ                    | `#D3DADD` |

Plus Jakarta Sans dùng cho tiêu đề; Inter dùng cho nội dung, điều hướng và form. Font được lưu cục bộ trong `public/fonts`. Nút và trường nhập bo `3px`, thẻ hồ sơ vuông, bộ lọc dạng pill. Dùng đường kẻ mảnh và khoảng trắng để phân nhóm; không dùng shadow trang trí. Token CSS nằm ở `src/app/globals.css` và bản mô tả máy đọc ở `.impeccable/design.json`.

## Thành phần và hành vi

- **Hero:** một ảnh minh họa, tiêu đề và nút dẫn tới danh bạ. Không tự động đổi ảnh.
- **Danh bạ:** 24 thẻ mẫu; tìm kiếm bỏ qua dấu tiếng Việt, bộ lọc theo lĩnh vực; có trạng thái không tìm thấy.
- **Chi tiết:** thông tin minh họa, chủ đề, FAQ và khung gợi ý tham gia. Nhãn mẫu luôn hiện rõ.
- **Câu hỏi:** nhãn trường nhập rõ ràng, gợi ý có thể chỉnh sửa, giới hạn 15–1.000 ký tự. Bước cuối là bản nháp chưa gửi; không có thông báo thành công hay cam kết phản hồi.
- **Trợ năng:** thứ tự heading rõ ràng, điều khiển bằng bàn phím, focus ring dễ thấy, màu chữ đủ tương phản và giảm chuyển động theo tùy chọn hệ thống.

Ảnh chia sẻ `public/og-image.png` dùng cùng bảng màu và nhãn “Bản minh họa”. Metadata của mỗi hồ sơ mô tả đúng dữ liệu mẫu; các trang giữ `noindex` cho tới khi nội dung được xác minh.
