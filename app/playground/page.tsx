import type { Metadata } from "next";
import { PlaygroundPage } from "@/components/playground/playground-page";

export const metadata: Metadata = {
  title: { absolute: "AccessLab | Accessible UI Playground" },
  description: "Build, Explore, and Test Accessible Components.",
};

export default function PlaygroundRoute() {
  return <PlaygroundPage />;
}
