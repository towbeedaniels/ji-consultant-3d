import { ScrollProvider, useScroll } from './hooks/useScroll.jsx'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import CoreValues from './components/CoreValues'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Blog from './components/Blog'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

function AppContent() {
  const { scrollY } = useScroll()
  
  return (
    <div className="app">
      <Navbar />
      <Hero scrollY={scrollY} />
      <Features scrollY={scrollY} />
      <CoreValues scrollY={scrollY} />
      <About scrollY={scrollY} />
      <Testimonials scrollY={scrollY} />
      <Blog scrollY={scrollY} />
      <CTA scrollY={scrollY} />
      <Contact scrollY={scrollY} />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <ScrollProvider>
      <AppContent />
    </ScrollProvider>
  )
}

export default App
