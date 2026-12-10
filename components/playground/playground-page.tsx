import type { ReactNode } from "react";
import Link from "next/link";

import { Disclosure } from "@/components/playground/disclosure/Disclosure";
import { ModalDialog } from "@/components/playground/modal-dialog/ModalDialog";
import { Tabs } from "@/components/playground/tabs/Tabs";
import type { TabDefinition } from "@/components/playground/tabs/Tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tabs as ShadcnTabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

type PlaygroundSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

function PlaygroundSection({
  title,
  description,
  children,
}: PlaygroundSectionProps) {
  const headingId = `playground-${title.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <section
      className="placeholder-card p-6 sm:p-8"
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="text-xl font-semibold text-ink sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
        {description}
      </p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function PlaygroundPage() {
  return (
    <main className="page-shell flex flex-1 py-12 sm:py-20">
      <div className="w-full">
        <header className="max-w-2xl">
          <p className="eyebrow">AccessLab</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Interactive Component Playground
          </h1>
          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Try each example with a mouse or keyboard. Use arrow keys for Tabs,
            Enter or Space for Disclosure, and Tab, Shift+Tab, or Escape in
            dialogs.
          </p>
          <Link className="button button-secondary mt-6" href="/">
            Back to Home
          </Link>
        </header>

        <div className="mt-10 grid gap-6">
          <PlaygroundSection
            title="Modal Dialog"
            description="A modal dialog component will appear here with keyboard focus management and accessible dialog semantics."
          >
            <ModalDialog
              title="Confirm project details"
              description="This sample modal demonstrates keyboard focus, backdrop dismissal, and Escape-key dismissal."
            >
              <p className="rounded-lg border border-border bg-canvas p-4 text-sm text-muted">
                Modal content remains contained within the dialog.
              </p>
            </ModalDialog>
          </PlaygroundSection>

          <PlaygroundSection
            title="Tabs"
            description="Use the arrow keys to move between tabs. Home and End move to the first and last tab."
          >
            <Tabs
              ariaLabel="Playground examples"
              tabs={[
                {
                  id: "overview",
                  label: "Overview",
                  content: (
                    <p>
                      Explore an accessible tab set with automatic keyboard
                      activation and one selected panel at a time.
                    </p>
                  ),
                },
                {
                  id: "features",
                  label: "Features",
                  content: (
                    <>
                      <p>This tab set supports:</p>
                      <ul className="mt-2 list-inside list-disc">
                        <li>Arrow-key navigation with wraparound</li>
                        <li>Home and End shortcuts</li>
                        <li>Accessible tab and panel relationships</li>
                      </ul>
                    </>
                  ),
                },
                {
                  id: "settings",
                  label: "Settings",
                  content: (
                    <p>
                      Settings are shown here as an example of a separate panel
                      associated with the selected tab.
                    </p>
                  ),
                },
              ] satisfies readonly [TabDefinition, ...TabDefinition[]]}
            />
          </PlaygroundSection>

          <PlaygroundSection
            title="Disclosure"
            description="Use the button to show or hide the associated content."
          >
            <Disclosure label="Project details">
              <p>
                AccessLab demonstrates accessible React components and
                keyboard-friendly interaction patterns.
              </p>
            </Disclosure>
          </PlaygroundSection>

          <PlaygroundSection
            title="shadcn/ui Dialog and Tabs"
            description="These examples use the generated shadcn/ui components alongside the custom implementations above."
          >
            <div className="grid gap-8">
              <div>
                <h3 className="mb-3 text-base font-semibold text-ink">
                  Dialog
                </h3>
                <Dialog>
                  <DialogTrigger className="button button-primary">
                    Open shadcn Dialog
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Project details</DialogTitle>
                      <DialogDescription>
                        This dialog uses shadcn/ui with its Base UI dialog
                        primitive.
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>

              <div>
                <h3 className="mb-3 text-base font-semibold text-ink">
                  Tabs
                </h3>
                <ShadcnTabs defaultValue="overview" className="w-full">
                  <TabsList
                    aria-label="shadcn example tabs"
                    className="flex-wrap justify-start"
                  >
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                  </TabsList>
                  <TabsContent
                    value="overview"
                    className="mt-3 rounded-lg border border-border bg-surface p-5 text-sm leading-6 text-muted"
                  >
                    An overview of the shadcn/ui Tabs example.
                  </TabsContent>
                  <TabsContent
                    value="features"
                    className="mt-3 rounded-lg border border-border bg-surface p-5 text-sm leading-6 text-muted"
                  >
                    Tabs are composed from a root, list, triggers, and panels.
                  </TabsContent>
                  <TabsContent
                    value="settings"
                    className="mt-3 rounded-lg border border-border bg-surface p-5 text-sm leading-6 text-muted"
                  >
                    Each tab value is associated with its corresponding panel.
                  </TabsContent>
                </ShadcnTabs>
              </div>
            </div>
          </PlaygroundSection>
        </div>
      </div>
    </main>
  );
}
