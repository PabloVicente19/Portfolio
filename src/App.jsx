import Navbar from "./components/layout/Navbar/Navbar"
import Hero from "./components/layout/Hero/Hero"
import AboutMe from "./components/layout/AboutMe/AboutMe"
import Skills from "./components/layout/Skills/Skills"
import Projects from "./components/layout/Projects/Projects"
import Services from "./components/layout/Services/Services"
import Contact from "./components/layout/Contact/Contact"
import Footer from "./components/layout/Footer/Footer"

function App() {

  return (
    <>
      <header>
        <Navbar />
        <Hero />
      </header>
      <main>
        <AboutMe />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
