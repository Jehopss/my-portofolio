import About from "./components/About";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Paper from "./components/Paper";
import Projects from "./components/Projects";
import QuestHud from "./components/QuestHud";
import Skills from "./components/Skills";
import SkipLink from "./components/SkipLink";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Paper />
        <Contact />
      </main>
      <Footer />
      <QuestHud />
      <Cursor />
    </>
  );
}
