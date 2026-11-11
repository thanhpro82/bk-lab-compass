# HUST Lab Finder

xây dựng web app để giải quyết vấn đề này 


flowchart LR

    %% Khai báo Node màn hình

    SCR01["<b>SCR-01: Khám phá & Chọn Lab</b><br/>(研究室一覧・選択画面)<br/>• Danh sách thẻ Lab HUST<br/>• Tag lọc nhanh lĩnh vực"]

    

    SCR02["<b>SCR-02: Chi tiết Lab & Tiền bối Q&A</b><br/>(研究室詳細・先輩Q&A画面)<br/>• Câu chuyện 'Lúc đầu chưa biết gì'<br/>• FAQ từ thành viên xác thực"]

    

    SCR03["<b>SCR-03: Soạn câu hỏi ẩn danh</b><br/>(匿名質問投稿画面)<br/>• Bảo chứng ẩn danh 100%<br/>• Thẻ gợi ý câu hỏi mẫu"]

    

    SCR04["<b>SCR-04: Gửi thành công & Hẹn phản hồi</b><br/>(質問送信完了画面)<br/>• Xác nhận gửi bảo mật<br/>• Hẹn thời gian trả lời 24-48h"]




    %% Luồng chuyển tiếp chính (Happy Path)

    SCR01 -->|1. Bấm 'Xem Q&A & Đặt câu hỏi'| SCR02

    SCR02 -->|2. Bấm 'Hỏi ẩn danh Lab này'| SCR03

    SCR03 -->|3. Bấm 'Gửi câu hỏi ẩn danh'| SCR04

    SCR04 -->|4. Bấm 'Khám phá thêm Lab khác'| SCR01

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d611640a-a9bf-4e0b-9f12-c79195a29c7d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
