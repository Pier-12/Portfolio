import Starfield from "./Starfield";

export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Halos de nébuleuse */}
      <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-nebula-violet/40 blur-[140px]" />
      <div className="absolute -right-40 -top-40 h-[700px] w-[700px] rounded-full bg-nebula-blue/50 blur-[160px]" />
      <div className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-indigo-900/30 blur-[140px]" />

      <Starfield />
    </div>
  );
}
