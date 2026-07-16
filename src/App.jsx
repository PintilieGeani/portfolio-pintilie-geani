import Hero from "./components/Hero"
import AppHeader from "./components/AppHeader"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contatti from "./components/Contatti"
import Lenis from 'lenis'
import { useEffect } from 'react'
import AppFooter from "./components/AppFooter"


function App() {

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      anchors: true
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <>
      <AppHeader />
      <Hero />
      <About />
      <Skills />
      <Projects/>
      <Contatti/>
      <AppFooter/>
    </>
  )
}

export default App
