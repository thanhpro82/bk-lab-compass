"use client";

import { useEffect, useRef, useState } from "react";
import { createDisclosure } from "@/lib/disclosure";

export interface QAItem {
  question: string;
  answer: string;
}

export interface QASectionProps {
  id?: string;
  title: string;
  desc: string;
  items: QAItem[];
}

function Answer({
  item,
  index,
  open,
  prefix,
}: {
  item: QAItem;
  index: number;
  open: boolean;
  prefix: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const initialOpen = useRef(open);
  const controller = useRef<ReturnType<typeof createDisclosure> | null>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    controller.current = createDisclosure(element, initialOpen.current);
    return () => controller.current?.destroy();
  }, []);

  useEffect(() => {
    controller.current?.setOpen(open);
  }, [open]);

  return (
    <div
      ref={root}
      className="faq-answer"
      data-accordion-panel
      id={`${prefix}-answer-${index}`}
      role="region"
      aria-labelledby={`${prefix}-question-${index}`}
      aria-hidden={!open}
      style={{ height: initialOpen.current ? "auto" : 0 }}
    >
      <div className="faq-answer-inner">
        <p>{item.answer}</p>
      </div>
    </div>
  );
}

export default function QASection({
  id = "faq",
  title,
  desc,
  items,
}: QASectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={id} className="editorial-section" data-antigravity-surface>
      <div className="editorial-shell section-grid">
        <div className="section-intro lg:top-28">
          <h2>{title}</h2>
          <p>{desc}</p>
        </div>
        <div>
          {items.map((item, index) => (
            <div className="faq-row" key={item.question}>
              <button
                type="button"
                id={`${id}-question-${index}`}
                aria-expanded={open === index}
                aria-controls={`${id}-answer-${index}`}
                onClick={() => setOpen(open === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className="faq-sign" aria-hidden="true" />
              </button>
              <Answer
                item={item}
                index={index}
                open={open === index}
                prefix={id}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
