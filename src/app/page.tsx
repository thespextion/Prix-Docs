import { Hero } from "@/components/home/Hero";
import { GitHubStats } from "@/components/home/GitHubStats";
import { Features } from "@/components/home/Features";
import { Installation } from "@/components/home/Installation";
import { CommandShowcase } from "@/components/home/CommandShowcase";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GitHubStats />
      <Features />
      <CommandShowcase />
      <Installation />
    </>
  );
}
