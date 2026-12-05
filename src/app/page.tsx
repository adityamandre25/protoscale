import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Capabilities } from "@/components/Capabilities";
import { Process } from "@/components/Process";
import { ConnectSection } from "@/components/ConnectSection";
import { Closing } from "@/components/Closing";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#F4F4F6]">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Capabilities />
        <Process />
        <ConnectSection />
      </main>
      <Closing />
    </div>
  );
}
