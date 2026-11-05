import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PlAiPage from "@/components/PlAiPage";

export const metadata: Metadata = {
  title: "PL-AI | Personal Learning Artificial Intelligence | DTS Inc",
  description:
    "Explore DTS Advanced Research Center's PL-AI concept: a validated, identity-aware persona layer for existing AI models.",
};

export default function PlAiRoute() {
  return (
    <PageShell>
      <PlAiPage />
    </PageShell>
  );
}
