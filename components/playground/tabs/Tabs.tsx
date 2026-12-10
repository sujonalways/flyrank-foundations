"use client";

import { useId, useRef, useState } from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
} from "react";

export type TabDefinition = {
  id: string;
  label: string;
  content: ReactNode;
};

type TabsProps = {
  ariaLabel: string;
  tabs: readonly [TabDefinition, ...TabDefinition[]];
};

export function Tabs({ ariaLabel, tabs }: TabsProps) {
  const tabsId = useId();
  const [selectedTabId, setSelectedTabId] = useState(tabs[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = (index: number) => {
    const tab = tabs[index];
    setSelectedTabId(tab.id);
    tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(nextIndex);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation="horizontal"
        className="flex max-w-full gap-1 overflow-x-auto border-b border-border"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === selectedTabId;
          const tabId = `${tabsId}-tab-${tab.id}`;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${tabsId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedTabId(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                isSelected
                  ? "border-primary text-primary"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => {
        const isSelected = tab.id === selectedTabId;

        return (
          <div
            key={tab.id}
            id={`${tabsId}-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`${tabsId}-tab-${tab.id}`}
            hidden={!isSelected}
            tabIndex={0}
            className="rounded-b-lg border border-t-0 border-border bg-surface p-5 text-sm leading-6 text-muted"
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}
