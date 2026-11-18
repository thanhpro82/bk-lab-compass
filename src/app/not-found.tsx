import Link from "next/link";
import ProgressStrip from "@/components/ProgressStrip";
import ArrowIcon from "@/components/editorial/ArrowIcon";

export default function NotFound() {
  return (
    <main>
      <ProgressStrip active={1} />
      <section className="shell not-found">
        <h1>Không tìm thấy trang</h1>
        <Link className="button button-primary" href="/#danh-ba-lab">
          Về danh bạ <ArrowIcon direction="right" />
        </Link>
      </section>
    </main>
  );
}
