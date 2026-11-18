"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ArrowIcon from "./ArrowIcon";

const NAV_ITEMS = [
  { label: "Khám phá lab", href: "/" },
  { label: "Lĩnh vực nghiên cứu", href: "/#danh-ba-lab" },
  { label: "Quy trình hỏi ẩn danh", href: "/#quy-trinh-tim-hieu" },
  { label: "Câu hỏi thường gặp", href: "/#faq" },
];

export default function PillNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const links =
      root.current?.querySelectorAll<HTMLElement>(".pill-link") ?? [];
    const setOrigin = (event: PointerEvent) => {
      const link = event.currentTarget as HTMLElement;
      const bounds = link.getBoundingClientRect();
      link.style.setProperty("--hover-x", `${event.clientX - bounds.left}px`);
      link.style.setProperty("--hover-y", `${event.clientY - bounds.top}px`);
    };

    links.forEach((link) => {
      link.addEventListener("pointerenter", setOrigin);
      link.addEventListener("pointerleave", setOrigin);
    });

    const close = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        toggle.current?.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        toggle.current?.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 768px)");
    const reset = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", close);
    desktop.addEventListener("change", reset);

    return () => {
      links.forEach((link) => {
        link.removeEventListener("pointerenter", setOrigin);
        link.removeEventListener("pointerleave", setOrigin);
      });
      document.removeEventListener("keydown", close);
      desktop.removeEventListener("change", reset);
    };
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <header className="site-header">
      <div className="header-inner" ref={root}>
        <Link className="brand-logo" href="/" aria-label="Về trang khám phá labhust">
          <img
            src="/logo-dark.svg"
            alt="labhust"
            width={156}
            height={48}
          />
        </Link>

        <nav className="pill-nav" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item, idx) => {
            const active = idx === 0 && isHome;
            return (
              <Link
                className="pill-link"
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                <span className="pill-fill" aria-hidden="true" />
                <span className="pill-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="desktop-language">
          <Link
            className="language-link"
            href="/labs/robotics/ask"
            aria-label="Mở hộp thư hỏi ẩn danh mẫu"
          >
            Hỏi ẩn danh · HUST
            <ArrowIcon />
          </Link>
        </div>

        <button
          ref={toggle}
          id="mobile-menu-toggle"
          className="menu-toggle"
          type="button"
          aria-controls="mobile-menu"
          aria-expanded={open}
          aria-label={open ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {open ? (
              <path d="m6 6 12 12M6 18 18 6" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>

        <div id="mobile-menu" hidden={!open}>
          <nav aria-label="Điều hướng di động">
            {NAV_ITEMS.map((item, index) => (
              <Link
                href={item.href}
                key={item.href}
                aria-current={index === 0 && isHome ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="index-number">0{index + 1}</span>
                <span>{item.label}</span>
                <ArrowIcon />
              </Link>
            ))}
            <Link
              className="language-link"
              href="/labs/robotics/ask"
              onClick={() => setOpen(false)}
            >
              Hỏi ẩn danh · HUST
              <ArrowIcon />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
