import Header from '../components/NavBar'
import Footer from '../components/Footer'
import Hero from '../pages/Hero'
import About from '../pages/About'
import StacksSection from '../pages/StacksSection'
import Projects from '../pages/Projects'
import Experience from '../pages/ProfessionalExp'
import Education from '../pages/Education'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <StacksSection />
        <Projects />
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  )
}
