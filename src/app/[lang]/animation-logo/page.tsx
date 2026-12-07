import type { Metadata } from "next";
import { LogoAnimation } from "@/common/components/LogoAnimation";

export const metadata: Metadata = {
  title: "Animation du logo · Gabriel Curinga",
  robots: { index: false },
};

export default function LogoAnimationPreview() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <LogoAnimation loopEvery={4500} className="text-[88px]" />
    </main>
  );
}
