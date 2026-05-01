import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import Services from '@/components/Services'
import Stats from '@/components/Stats'
import AppDownload from '@/components/AppDownload'
import Drivers from '@/components/Drivers'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import Loader from '@/components/Loader'

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Services />
        <Stats />
        <AppDownload />
        <Drivers />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
