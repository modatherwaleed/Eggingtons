import type { Metadata } from "next";
import MenuPageContent from "@/components/menu/MenuPageContent";

export const metadata: Metadata = {
  title: "Menu | Eggington's",
  description:
    "Browse Eggington's full breakfast, brunch & lunch menu — Benedicts, Mexican specialties, giant cinnamon rolls, bottomless mimosas & more. Open 6am–2pm daily.",
};

export default function MenuPage() {
  return (
    <main>
      <MenuPageContent />
    </main>
  );
}
