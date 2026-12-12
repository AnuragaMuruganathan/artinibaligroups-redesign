"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {faqs.slice(0, 5).map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="faq-item" data-open={isOpen}>
            <h3 style={{ margin: 0 }}>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-b-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                {f.q}
                <Plus aria-hidden />
              </button>
            </h3>
            <div className="faq-panel" id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
