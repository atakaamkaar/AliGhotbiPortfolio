import Navbar from '@/components/portfolio/Navbar'
import Hero from '@/components/portfolio/Hero'
import About from '@/components/portfolio/About'
import TechStack from '@/components/portfolio/TechStack'
import Experience from '@/components/portfolio/Experience'
import Projects from '@/components/portfolio/Projects'
import Education from '@/components/portfolio/Education'
import Skills from '@/components/portfolio/Skills'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Experience />
      <Projects />
      <Education />
      <Skills />
      <Contact />
      <Footer />
    </main>
  )
}
