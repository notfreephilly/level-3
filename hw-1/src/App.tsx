import './App.css'
import { Hero, HeroTwo } from './components/Hero/Hero'
import { CtaOne } from './components/Cta-1/CtaOne'
import { CtaTwo, CtaThree, CtaFour } from './components/Cta-2/CtaTwo'
import { CtaGrid } from './components/Cta-Grid/CtaGrid'
import { Footer } from './components/Footer/Footer'



function App() {

  return (
    <>
      <Hero />
      <CtaOne />
      <CtaTwo />
      <HeroTwo />
      <CtaThree />
      <CtaGrid />
      <CtaFour />
      <Footer />
    </>
  )
}

export default App
