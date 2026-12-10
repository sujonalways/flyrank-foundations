"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";

type DisclosureProps = {
  label: string;
  children: ReactNode;
  defaultExpanded?: boolean;
};

export function Disclosure({
  label,
  children,
  defaultExpanded = false,
}: DisclosureProps) {
  const contentId = useId();
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div>
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="button button-secondary"
      >
        {label}
      </button>
      <div
        id={contentId}
        hidden={!isExpanded}
        className="mt-4 rounded-lg border border-border bg-canvas p-5 text-sm leading-6 text-muted"
      >
        {children}
      </div>
    </div>
  );
}
