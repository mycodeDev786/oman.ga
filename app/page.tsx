import Hero from '@/components/home/Hero'
import About from '@/components/home/About'
import WhyOman from '@/components/home/WhyOman'
import Gallery from '@/components/home/Gallery'
import Services from '@/components/home/Services'
import VideoSection from '@/components/home/VideoSection'
import CtaBanner from '@/components/home/CtaBanner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <WhyOman />
      <Gallery />
      <Services />
      <VideoSection />
      <CtaBanner />
    </>
  )
}
