import { Mail } from 'lucide-react'
import { contactConfig } from '../config/contactConfig'
import InstagramIcon from './InstagramIcon'

const Footer = () => {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <footer className="bg-forest-950 text-white">
      <div className="container-main grid gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/Logo/Logo.PNG" alt="Taqwa Sisters Foundation logo" className="h-12 w-12 rounded-full bg-white object-contain p-1" />
            <div><strong>TAQWA SISTERS FOUNDATION</strong><small className="block text-xs text-white/55">Compassion Through Practical Action</small></div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">Working together to support underprivileged communities across Bangladesh with food, healthcare, emergency relief, and livelihood opportunities.</p>
          <div className="mt-5 flex gap-2">
            <a
              href={contactConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/75 hover:bg-white/10"
            >
              <InstagramIcon size={16} />
            </a>
          </div>
        </div>
        <div><h3 className="mb-5 font-bold">Explore</h3><div className="space-y-3 text-sm text-white/65"><button onClick={() => go('about')} className="block hover:text-white">About Us</button><button onClick={() => go('programs')} className="block hover:text-white">What We Do</button><button onClick={() => go('activities')} className="block hover:text-white">Our Work</button><button onClick={() => go('contact')} className="block hover:text-white">Contact</button></div></div>
        <div><h3 className="mb-5 font-bold">Our Programs</h3><div className="space-y-3 text-sm text-white/65"><button onClick={() => go('programs')} className="block hover:text-white">Food Assistance</button><button onClick={() => go('programs')} className="block hover:text-white">Emergency Relief</button><button onClick={() => go('programs')} className="block hover:text-white">Healthcare Support</button><button onClick={() => go('programs')} className="block hover:text-white">Livelihood Support</button></div></div>
        <div>
          <h3 className="mb-5 font-bold">Contact</h3>
          <div className="space-y-4 text-sm text-white/65">
            <a href={`mailto:${contactConfig.email}`} className="flex items-center gap-3 hover:text-white">
              <Mail size={17} className="shrink-0 text-gold-400" />
              {contactConfig.email}
            </a>
            <a href={contactConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
              <InstagramIcon size={17} className="shrink-0 text-gold-400" />
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="container-main flex flex-col gap-4 px-5 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} TAQWA SISTERS FOUNDATION. All rights reserved.</p><div className="flex flex-wrap gap-5"><a href="#">Privacy Policy</a><a href="#">Donation Policy</a><a href="#">Terms & Conditions</a></div></div></div>
    </footer>
  )
}

export default Footer
