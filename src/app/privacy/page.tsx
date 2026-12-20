import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy | IRON DISTRICT FITNESS" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" paragraphs={[
      "This is a demonstration website for IRON DISTRICT FITNESS. The free-trial form on this site is a frontend prototype: details you type into it are validated in your browser only, are not transmitted to any server, and do not book a trial session.",
      "No accounts, cookies for advertising, or payment details are collected by this demo. Trainer profiles, testimonials, prices and contact details shown on the site are sample content.",
      "If this website goes live for a real gym, this page must be replaced with that business's actual privacy policy covering what personal data is collected, why, how long it is kept, and how members can request access or deletion.",
      "Questions about this demo can be sent to train@irondistrict.example (demonstration address).",
    ]} />
  );
}
