# HUST Lab Finder

Bản demo frontend giúp sinh viên khám phá hướng nghiên cứu và chuẩn bị câu hỏi đầu tiên. Trang có **24 hồ sơ lab minh họa** trong `data.json`. Tên, mô tả, FAQ và thông tin tham gia chỉ là dữ liệu mẫu; đây không phải danh bạ chính thức của HUST.

## Chạy tại máy

Yêu cầu Node.js 20.9 trở lên và npm.

```sh
npm ci
npm run dev
```

Mở `http://localhost:3000`. Kiểm tra trước khi triển khai:

```sh
npm run lint
npm test
npm run build
```

## Cấu trúc

- `data.json`: nội dung trang chủ, danh mục, gợi ý câu hỏi và 24 hồ sơ mẫu.
- `src/lib/catalog.ts`: đọc và kiểm tra dữ liệu JSON trên server, cung cấp hồ sơ cho React Server Components.
- `src/lib/labs.ts`: kiểu dữ liệu, lọc danh bạ và kiểm tra bản nháp câu hỏi.
- `src/app/`: các route Next.js App Router: `/`, `/labs/[slug]` và `/labs/[slug]/ask`.
- `src/components/editorial/`: phần lọc danh bạ và biểu mẫu xem trước bản nháp chạy trên client.
- `public/og-image.png`: ảnh chia sẻ chung 1200 × 630; metadata riêng cho trang chủ và hồ sơ.

Danh bạ được render sẵn lúc build. Bộ lọc tên, chủ đề và lĩnh vực hoạt động trong trình duyệt. Màn hình câu hỏi **chỉ hiển thị bản nháp cục bộ**: không gửi, không lưu lên server và không hứa thời gian phản hồi. Tải lại trang sẽ mất bản nháp. Không có cơ sở dữ liệu, API gửi câu hỏi hay biến môi trường bí mật.

## Triển khai Vercel

Import repository vào Vercel với preset **Next.js**; dùng lệnh cài đặt và build mặc định. Không cần cấu hình database. Bật **Automatically expose System Environment Variables** trong phần Environment Variables của dự án. `metadataBase` dùng `VERCEL_PROJECT_PRODUCTION_URL` để tạo URL tuyệt đối cho Open Graph; khi chạy local dùng `http://localhost:3000`.

Các trang hiện có `noindex, nofollow` vì dữ liệu vẫn là minh họa. Khi thay bằng thông tin đã xác minh và có quy trình liên hệ thật, hãy cập nhật nội dung, chính sách lập chỉ mục và luồng câu hỏi cùng lúc.

Repository này có liên kết với [Lovable](https://lovable.dev). Push commit mới lên `main` sẽ đồng bộ về editor; không viết lại lịch sử Git đã publish.
