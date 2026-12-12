import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Missions from "@/components/Missions";
import Trajectory from "@/components/Trajectory";
import Manifesto from "@/components/Manifesto";
import Contact from "@/components/Contact";
import MissionNav from "@/components/MissionNav";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Skills />
        <Missions />
        <Trajectory />
        <Manifesto />
        <Contact />
      </main>

      <MissionNav />
    </>
  );
}
