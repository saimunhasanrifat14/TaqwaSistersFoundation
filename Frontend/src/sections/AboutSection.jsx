import { Eye, HeartHandshake, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const AboutSection = () => (
  <section id="about" className="section-padding bg-white">
    <div className="container-main">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img className="h-[500px] w-full rounded-sm object-cover" src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=85" alt="Volunteers working together in a community" />
          <div className="absolute -bottom-6 right-5 hidden w-48 bg-forest-900 p-6 text-white shadow-xl sm:block"><p className="text-3xl font-bold">Compassion</p><p className="mt-1 text-sm text-white/70">Guiding every action</p></div>
        </div>
        <div>
          <SectionHeading eyebrow="About Hope Foundation" title="A Mission Built on Compassion and Action" align="left" />
          <p className="text-[15px] leading-7 text-slate-600">Hope Foundation is being shaped around a simple belief: meaningful change begins when people are met with dignity, practical support, and genuine care. We aim to support vulnerable children and families through community-led education, basic needs, healthcare, and emergency response programs.</p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">Our work is intended to address immediate challenges while helping communities build pathways toward stability and opportunity.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="border-l-2 border-gold-400 pl-4"><Eye className="mb-2 text-forest-700" size={21} /><h3 className="font-bold text-forest-950">Our Mission</h3><p className="mt-2 text-sm leading-6 text-slate-600">Deliver practical assistance with compassion and respect.</p></div>
            <div className="border-l-2 border-gold-400 pl-4"><ShieldCheck className="mb-2 text-forest-700" size={21} /><h3 className="font-bold text-forest-950">Our Vision</h3><p className="mt-2 text-sm leading-6 text-slate-600">Communities where dignity and opportunity are within reach.</p></div>
          </div>
          <div className="mt-7 flex items-center gap-3 rounded-md bg-cream-50 p-4 text-sm text-slate-700"><HeartHandshake className="shrink-0 text-forest-700" /><span><strong>Core values:</strong> Compassion, dignity, accountability, inclusion, and community partnership.</span></div>
          <button className="mt-7 flex items-center gap-2 border-b border-forest-900 pb-1 text-sm font-bold text-forest-900">Learn More <span>→</span></button>
        </div>
      </div>
    </div>
  </section>
)

export default AboutSection
