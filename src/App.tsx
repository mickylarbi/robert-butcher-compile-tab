import About from "./components/About";
import Awards from "./components/Awards";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <main className="overflow-x-hidden bg-black tracking-tighter text-gray-200 antialiased">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Awards />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}

export default App;
