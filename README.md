# HUST Lab Finder

Cổng tra cứu 36 phòng thí nghiệm và trung tâm nghiên cứu thuộc 9 đơn vị của Đại học Bách khoa Hà Nội. Sinh viên có thể lọc theo lĩnh vực, so sánh tối đa 3 phòng lab cạnh nhau, đọc nhiệm vụ mẫu cho thành viên mới, chỉnh sửa mẫu email liên hệ và đặt câu hỏi ẩn danh không cần đăng nhập.

## Chạy tại máy

Yêu cầu Node.js 20.9 trở lên, npm và biến môi trường `MONGODB_URI` trong `.env.local` (xem `.env.example`).

```sh
npm ci
npm run seed
npm run dev
```

Mở `http://localhost:3000`. Kiểm tra trước khi triển khai:

```sh
npm run lint
npm test
npm run build
```

## Cấu trúc

- `scripts/hust-labs-seed.ts` và `scripts/seed-mongodb.ts`: tập dữ liệu 36 phòng lab từ 9 đơn vị HUST (SoICT, SEEE, SME, SCLS, SMSE, FaMI, SEP, SEM và các viện nghiên cứu) cùng script đồng bộ vào MongoDB (upsert 36 bản ghi chuẩn và xóa bản ghi cũ ngoài danh sách seed).
- `src/lib/labs.ts`: schema Zod, bộ lọc tiếng Việt không phụ thuộc dấu, tạo mẫu email và kiểm tra câu hỏi ẩn danh.
- `src/lib/catalog.ts` và `src/lib/mongodb.ts`: đọc danh bạ, hồ sơ và câu hỏi ẩn danh từ MongoDB kèm lớp cache trên server.
- `src/app/`: các route App Router gồm `/`, `/compare`, `/labs/[slug]`, `/labs/[slug]/ask` và API routes trong `src/app/api/`.
- `src/components/`: giao diện danh bạ, so sánh, hồ sơ chi tiết, hỏi đáp ẩn danh và soạn mẫu email.

## Chính sách dữ liệu và ẩn danh

Biểu mẫu hỏi đáp không yêu cầu đăng nhập và từ chối mọi trường định danh cá nhân (họ tên, email, MSSV). Cơ sở dữ liệu câu hỏi chỉ lưu mã phòng lab, nội dung câu hỏi, mã theo dõi `HLF-XXXX` và thời điểm gửi. Nội dung hỏi đáp hiển thị công khai trên trang hồ sơ lab; tính năng xác thực tài khoản đại diện phòng lab chưa bật ở bản hiện tại (xem `roadmap.md`).

Các mục chưa có công bố công khai trên cổng thông tin HUST (như email trưởng phòng hoặc lịch tuyển kỳ tới) đều gắn nhãn `Chưa xác minh` kèm đường dẫn nguồn gốc.

Repository này liên kết với [Lovable](https://lovable.dev). Push commit mới lên `main` sẽ đồng bộ về editor; không viết lại lịch sử Git đã publish.
