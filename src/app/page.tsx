import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import SecurityLab from "@/components/SecurityLab";
import Learning from "@/components/Learning";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-black text-white">

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <SecurityLab />

      <Learning />

      <Projects />

      <Contact />

    </main>
  );
}