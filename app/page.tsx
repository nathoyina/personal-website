import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LearningTools } from "@/components/LearningTools";
import { OtherExperiments } from "@/components/OtherExperiments";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <LearningTools />
        <OtherExperiments />
        <About />
      </main>
      <Footer />
    </>
  );
}
