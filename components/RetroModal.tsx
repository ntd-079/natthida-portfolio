"use client";

import { RESUME_SUMMARY } from "@/data/portfolio";

export type ModalState =
  | { type: "resume" }
  | { type: "project"; title: string; tag: string }
  | null;

interface RetroModalProps {
  modal: ModalState;
  onClose: () => void;
}

export function RetroModal({ modal, onClose }: RetroModalProps) {
  if (!modal) return null;

  const title =
    modal.type === "resume"
      ? RESUME_SUMMARY.title
      : `${modal.tag} — ${modal.title}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-deep-navy/70 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-2xl bg-cream-surface border-4 border-deep-navy rounded-lg p-6 md:p-8 retro-shadow-lg flex flex-col gap-5 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-3 border-b-2 border-deep-navy">
          <h3
            id="modal-title"
            className="font-headline text-headline-sm text-deep-navy"
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-9 h-9 bg-light-primary text-light-on-primary border-2 border-deep-navy rounded-base font-headline text-label-md retro-btn cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="font-body text-body-md text-deep-navy flex flex-col gap-4">
          {modal.type === "resume" ? (
            <>
              <p className="font-semibold">{RESUME_SUMMARY.headline}</p>
              <p>{RESUME_SUMMARY.tagline}</p>
              <ul className="list-disc pl-5 flex flex-col gap-1.5">
                {RESUME_SUMMARY.highlights.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong> {item.detail}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>
                กำลังเปิดหน้าต่างพรีวิวสำหรับ <strong>{modal.title}</strong>
              </p>
              <p className="p-3 bg-pastel-green border-2 border-deep-navy rounded-base">
                สถานะ: พร้อมเล่น (Ready to Play) • รองรับ Desktop &amp; Mobile
              </p>
            </>
          )}
        </div>

        <div className="flex justify-end pt-2 border-t-2 border-deep-navy">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-golden-yellow text-deep-navy border-2 border-deep-navy rounded-base font-headline text-label-md retro-btn cursor-pointer"
          >
            CLOSE [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
