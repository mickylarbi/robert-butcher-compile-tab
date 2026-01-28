import About from "./components/About";
import Awards from "./components/Awards";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  return (
    <main className="overflow-x-hidden bg-black tracking-tighter text-gray-200 antialiased">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Awards />
    </main>
  );
}

export default App;
