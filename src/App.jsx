import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StorySection from './components/StorySection'
import CakesSection from './components/CakesSection'
import ReviewsSection from './components/ReviewsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import CafeMenuSection from './components/CafeMenuSection'
import CafeGallery from './components/CafeGallery'
export default function App() {
  return (
    <div className="min-h-screen bg-[#F6F1EA] text-[#3D2118] bg-dots">
      <Navbar />
      <Hero />
      <StorySection />
      <CakesSection />
      <CafeMenuSection/>
      <CafeGallery />
      <ReviewsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}