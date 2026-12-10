import { Eye, HeartHandshake, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const AboutSection = () => (
  <section id="about" className="section-padding bg-white">
    <div className="container-main">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <img className="h-125 w-full rounded-sm object-cover" src="/About/AboutIMG.PNG" alt="Taqwa Sisters Foundation community work" />
          <div className="absolute -bottom-6 right-5 hidden w-48 bg-forest-900 p-6 text-white shadow-xl sm:block"><p className="text-3xl font-bold">Compassion</p><p className="mt-1 text-sm text-white/70">Guiding every action</p></div>
        </div>
        <div>
          <SectionHeading eyebrow="WHO WE ARE" title="Helping People, Changing Lives" align="left" />
          <p className="text-[15px] leading-7 text-slate-600">TAQWA SISTERS FOUNDATION is a community-driven humanitarian initiative supporting underprivileged families and individuals across Bangladesh.</p>
          <p className="mt-4 text-[15px] leading-7 text-slate-600">We stand beside families during difficult times by supporting essential needs, medical treatment, clean water, winter relief, food distribution, and livelihood opportunities.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="border-l-2 border-gold-400 pl-4"><Eye className="mb-2 text-forest-700" size={21} /><h3 className="font-bold text-forest-950">Our Mission</h3><p className="mt-2 text-sm leading-6 text-slate-600">Deliver practical assistance with compassion and dignity.</p></div>
            <div className="border-l-2 border-gold-400 pl-4"><ShieldCheck className="mb-2 text-forest-700" size={21} /><h3 className="font-bold text-forest-950">Our Vision</h3><p className="mt-2 text-sm leading-6 text-slate-600">Communities where dignity and opportunity are within reach.</p></div>
          </div>
          <div className="mt-7 flex items-center gap-3 rounded-md bg-cream-50 p-4 text-sm text-slate-700"><HeartHandshake className="shrink-0 text-forest-700" /><span><strong>Core values:</strong> Compassion, dignity, accountability, inclusion, and community partnership.</span></div>
          <button onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })} className="mt-7 flex items-center gap-2 border-b border-forest-900 pb-1 text-sm font-bold text-forest-900">Explore Our Work <span>→</span></button>
        </div>
      </div>
    </div>
  </section>
)

export default AboutSection
