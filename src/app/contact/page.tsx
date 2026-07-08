import type { Metadata } from "next";
import ContactPageContent from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us | Eggington's",
  description:
    "Visit Eggington's at 229 E 2nd St, Casper, WY. Open daily 6am–2pm. Call (307) 265-8700 for reservations, catering, or questions.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactPageContent />
    </main>
  );
}
