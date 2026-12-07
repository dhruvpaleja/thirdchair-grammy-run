import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Strip, Nav, Marquee, Today, Scoreboard, BlogFix, LinkedIn, Plan, Handoff, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main id="top" className="pt-8">
        <Hero />
        <Marquee />
        <Today />
        <Scoreboard />
        <BlogFix />
        <LinkedIn />
        <Plan />
        <Handoff />
        <Final />
      </main>
    </>
  );
}
