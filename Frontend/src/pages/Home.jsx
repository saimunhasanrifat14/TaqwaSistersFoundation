import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroSection from '../sections/HeroSection'
import AboutSection from '../sections/AboutSection'
import ProgramsSection from '../sections/ProgramsSection'
import ActivityGallery from '../sections/ActivityGallery'
import ManualDonationSection from '../sections/ManualDonationSection'
import ContactSection from '../sections/ContactSection'

const Home = () => (
  <>
    <Navbar />
    <main>
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <ActivityGallery />
      <ManualDonationSection />
      <ContactSection />
    </main>
    <Footer />
  </>
)

export default Home
