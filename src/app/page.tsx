import Background from "@/components/Background";
import OrbitLogo from "@/components/OrbitLogo";
import MissionHud from "@/components/MissionHud";
import PaletteTrigger from "@/components/PaletteTrigger";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Missions from "@/components/Missions";
import Trajectory from "@/components/Trajectory";
import Contact from "@/components/Contact";
import MissionNav from "@/components/MissionNav";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <>
      <Background />

      <div className="relative z-10">
        <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-6 py-6 sm:px-12">
          <OrbitLogo />
          <div className="flex items-center gap-3">
            <MissionHud />
            <PaletteTrigger />
          </div>
        </header>

        <main>
          <Hero />
          <Skills />
          <Missions />
          <Trajectory />
          <Contact />
        </main>

        <MissionNav />
      </div>

      <CommandPalette />
    </>
  );
}
