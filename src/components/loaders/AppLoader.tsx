import { Clapperboard } from "lucide-react";

export default function AppLoader() {
  return (
    <div className="fixed top-0 inset-0 z-100000 w-full h-dvh bg-[#262626] pointer-events-none grid place-items-center overflow-hidden">
      <Clapperboard
        size={45}
        className="text-[#647278] opacity-40 select-none loader-pulse"
      />
    </div>
  );
}
