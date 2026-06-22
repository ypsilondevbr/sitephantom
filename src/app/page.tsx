import { NeuralBackground } from "@/components/NeuralBackground/NeuralBackground";
import { CyberNavbar } from "@/components/CyberNavbar/CyberNavbar";
import { PhantomHero } from "@/components/Hero/PhantomHero";
import { CustomCursor } from "@/components/CustomCursor/CustomCursor";
import { AdvantagesPanel } from "@/components/AdvantagesPanel/AdvantagesPanel";
import { FAQSection } from "@/components/FAQ/FAQSection";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen flex flex-col items-center selection:bg-brand-primary selection:text-white">
      <CustomCursor />
      <NeuralBackground />
      <CyberNavbar />
      <PhantomHero />
      <AdvantagesPanel />
      <FAQSection />
    </main>
  );
}
