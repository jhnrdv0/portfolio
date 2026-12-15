import { About } from "../components/About";
import { Background } from "../components/Background";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Nav } from "../components/Navbar";
import { Projects } from "../components/Projects";
import { SideNav } from "../components/SideNav";
import { Skills } from "../components/Skills";
import { Stages } from "../components/Stages";

export default function HomePage() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl border-x border-line">
      <Nav />
      <Hero />
      <Stages />
      <div className="grid grid-cols-[200px_minmax(0,1fr)] max-md:grid-cols-1">
        <SideNav />
        <main>
          <About />
          <Skills />
          <Projects />
          <Background />
          <Contact />
        </main>
      </div>
      <Footer />
    </div>
  );
}
