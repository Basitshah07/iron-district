import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Terms | IRON DISTRICT FITNESS" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" paragraphs={[
      "This is a demonstration website. Membership prices, opening hours, trainer profiles and testimonials are sample content and do not form a real offer or contract.",
      "Submitting the free-trial form does not book a session or create a membership. To book a real trial, contact the gym by phone.",
      "Training involves physical exertion. Always train within your ability, follow coach guidance on technique, and consult a medical professional before starting a new exercise program if you have any health concerns.",
      "If this website goes live for a real gym, these terms must be replaced with that business's actual membership terms, including payment, cancellation and facility rules.",
    ]} />
  );
}
