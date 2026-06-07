import { Suspense, lazy } from 'react'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import { Skills } from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'

import Contact from './components/Contact'
import Footer from './components/Footer'

// Lazy load heavy Three.js scene
const SceneBackground = lazy(() => import('./components/SceneBackground'))

export default function App() {
  return (
    <>
      <Loader />
      <ScrollProgress />

      {/* Three.js background — lazy loaded */}
      <Suspense fallback={null}>
        <SceneBackground />
      </Suspense>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />

        <Contact />
      </main>

      <Footer />
    </>
  )
}
