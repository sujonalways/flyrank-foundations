"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { createPortal } from "react-dom";

type ModalDialogProps = {
  triggerLabel?: string;
  title?: string;
  description?: string;
  closeLabel?: string;
  children?: ReactNode;
};

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([type='hidden']):not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "object",
  "embed",
  "audio[controls]",
  "video[controls]",
  "summary",
  "[contenteditable]:not([contenteditable='false'])",
  "[tabindex]",
].join(",");

export function ModalDialog({
  triggerLabel = "Open Modal",
  title = "Modal dialog",
  description = "Review the information below.",
  closeLabel = "Close",
  children,
}: ModalDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const appFrame = document.querySelector<HTMLElement>(".app-frame");
    const previousOverflow = document.body.style.overflow;
    const wasAppFrameInert = appFrame?.hasAttribute("inert") ?? false;

    document.body.style.overflow = "hidden";
    appFrame?.setAttribute("inert", "");

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;

      if (appFrame) {
        if (wasAppFrameInert) {
          appFrame.setAttribute("inert", "");
        } else {
          appFrame.removeAttribute("inert");
        }
      }

      openerRef.current?.focus();
    };
  }, [isOpen]);

  const openModal = (event: ReactMouseEvent<HTMLButtonElement>) => {
    openerRef.current = event.currentTarget;
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleDialogKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key !== "Tab" || !dialogRef.current) {
      return;
    }

    const focusableElements = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter(
      (element) =>
        element.tabIndex >= 0 &&
        !element.matches(":disabled") &&
        element.getClientRects().length > 0 &&
        getComputedStyle(element).visibility !== "hidden" &&
        !element.closest("[inert], [hidden], [aria-hidden='true']"),
    );

    if (focusableElements.length === 0) {
      event.preventDefault();
      dialogRef.current.focus();
      return;
    }

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    const activeElement = document.activeElement;

    if (event.shiftKey) {
      if (activeElement === firstFocusable || activeElement === dialogRef.current) {
        event.preventDefault();
        lastFocusable.focus();
      }
      return;
    }

    if (activeElement === lastFocusable) {
      event.preventDefault();
      firstFocusable.focus();
    }
  };

  const handleBackdropMouseDown = (
    event: ReactMouseEvent<HTMLDivElement>,
  ) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  const dialog = isOpen
    ? createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onMouseDown={handleBackdropMouseDown}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            onKeyDown={handleDialogKeyDown}
            className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-7"
          >
            <h2 id={titleId} className="text-xl font-semibold text-ink">
              {title}
            </h2>
            <p id={descriptionId} className="mt-3 text-sm leading-6 text-muted">
              {description}
            </p>

            {children && <div className="mt-5">{children}</div>}

            <div className="mt-6 flex justify-end">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className="button button-secondary"
              >
                {closeLabel}
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button type="button" onClick={openModal} className="button button-primary">
        {triggerLabel}
      </button>
      {dialog}
    </>
  );
}
