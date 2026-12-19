import type { CSSProperties } from "react";
import { GeneratingLoader } from "@/components/GeneratingLoader";
import OverlapStaggerDelay from "@/components/OverlapStaggerDelay";
type StaggerStyle = CSSProperties & { "--delay": string };


const staggerStyle = (delay: string): StaggerStyle => ({ "--delay": delay });

export default function Home() {
  return (
    <div className="min-h-screen mx-auto flex items-center px-10">
      <OverlapStaggerDelay/>
    </div>
  );
}
