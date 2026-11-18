import Link from "next/link";
import ProgressStrip from "@/components/ProgressStrip";
import ArrowIcon from "@/components/editorial/ArrowIcon";

export default function NotFound() {
  return (
    <main>
      <ProgressStrip active={1} />
      <section className="shell not-found">
        <p className="sample-badge">Không tìm thấy trang</p>
        <h1>Hướng này chưa có trong danh bạ mẫu.</h1>
        <p>Đường dẫn có thể đã thay đổi. Bạn có thể quay lại danh sách để tìm một lĩnh vực khác.</p>
        <Link className="button button-primary" href="/#danh-ba-lab">
          Về danh bạ <ArrowIcon direction="right" />
        </Link>
      </section>
    </main>
  );
}
