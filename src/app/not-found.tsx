import Link from "next/link";
import ArrowIcon from "@/components/editorial/ArrowIcon";
import Magnet from "@/components/editorial/Magnet";

export default function NotFound() {
  return (
    <main>
      <section className="page-hero">
        <div className="editorial-shell page-hero-grid">
          <div>
            <h1>Không tìm thấy trang hoặc phòng lab bạn yêu cầu.</h1>
          </div>
          <div>
            <p>
              Đường dẫn có thể đã thay đổi hoặc mã phòng thí nghiệm không tồn
              tại trong danh bạ HUST Lab Finder hiện tại.
            </p>
            <div className="hero-actions">
              <Magnet>
                <Link className="editorial-button" href="/">
                  <span>Về trang khám phá lab</span>
                  <ArrowIcon />
                </Link>
              </Magnet>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
