import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroSection from '../sections/HeroSection'
import AboutSection from '../sections/AboutSection'
import ProgramsSection from '../sections/ProgramsSection'
import TransparencySection from '../sections/TransparencySection'
import ImpactSection from '../sections/ImpactSection'
import CampaignSection from '../sections/CampaignSection'
import DonationSection from '../sections/DonationSection'
import AccountabilitySection from '../sections/AccountabilitySection'
import ContactSection from '../sections/ContactSection'

const Home = () => (
  <>
    <Navbar />
    <main>
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <TransparencySection />
      <ImpactSection />
      <CampaignSection />
      <DonationSection />
      <AccountabilitySection />
      <ContactSection />
    </main>
    <Footer />
  </>
)

export default Home
