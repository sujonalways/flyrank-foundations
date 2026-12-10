# Accessibility assignment notes

## What I built manually

- The custom Modal Dialog in [ModalDialog.tsx](./components/playground/modal-dialog/ModalDialog.tsx) moves focus into the dialog, traps Tab and Shift+Tab, closes on Escape, marks the application frame inert while open, and returns focus to its trigger.
- The custom Tabs in [Tabs.tsx](./components/playground/tabs/Tabs.tsx) use automatic activation, roving `tabIndex`, Left/Right/Home/End navigation, and linked tab/panel IDs.
- The custom Disclosure in [Disclosure.tsx](./components/playground/disclosure/Disclosure.tsx) uses a native button and exposes its expanded state and controlled content.

## What shadcn/ui handled

The official shadcn CLI configured the project for Next.js and Tailwind CSS 4 and generated the Dialog and Tabs wrappers in [dialog.tsx](./components/ui/dialog.tsx) and [tabs.tsx](./components/ui/tabs.tsx). They wrap Base UI primitives for dialog and tab behavior and provide styled composition components. The Dialog close controls use `DialogPrimitive.Close` directly so the project only keeps the requested Dialog and Tabs components.

The playground keeps the custom components and shadcn examples in separate sections. Both shadcn examples are labeled, including the Tabs list.

## Concrete implementation gaps

1. **The custom Modal maintains its own focusable-element list and trap.** `ModalDialog.tsx` defines `FOCUSABLE_SELECTOR` and manually cycles focus in `handleDialogKeyDown` (lines 15 and 83–129). The generated `dialog.tsx` delegates its root, popup, backdrop, portal, and close behavior to `DialogPrimitive` (lines 9–71). This reduces custom focus-management code, but also means the custom selector must be kept current for newly introduced or unusual focusable elements. The current implementation filters disabled, hidden, inert, and non-visible candidates, and includes common native controls such as `<summary>`.

2. **The custom Tabs component only implements horizontal navigation and requires unique caller-provided IDs.** Its handler implements Left/Right/Home/End (lines 35–51), and it builds DOM IDs and React keys from `tab.id` (lines 68 and 102). The generated `tabs.tsx` exposes an `orientation` prop and forwards it to `TabsPrimitive.Root` (lines 7–17); its triggers also forward Base UI tab props (lines 55–68). The custom component does not offer vertical-tab keyboard behavior or disabled-tab support, and duplicate `id` values would create duplicate IDs and keys.

## Remaining limitations

- Custom Modal focus restoration assumes its trigger remains mounted. If the trigger is removed while the dialog is open, it does not choose a separate logical fallback target.
- The custom Tabs API is intentionally horizontal; callers must provide non-empty tabs with unique IDs.
- The custom Modal's focusable selector is maintained locally and may need updates for additional or user-defined focusable element types.
- The shadcn components rely on the installed Base UI primitives and the generated Tailwind theme setup; they are not dependency-free components.

## References

- [W3C APG Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [W3C APG Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)
- [W3C APG Disclosure Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- [shadcn/ui Next.js installation](https://ui.shadcn.com/docs/installation/next)
