import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <hr className="mx-auto w-64 border-text-muted/20" />
        <Experience />
        <hr className="mx-auto w-64 border-text-muted/20" />
        <Projects />
        <hr className="mx-auto w-64 border-text-muted/20" />
        <Skills />
        <hr className="mx-auto w-64 border-text-muted/20" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
