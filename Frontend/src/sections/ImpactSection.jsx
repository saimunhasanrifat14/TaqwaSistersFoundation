import { Quote } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const stats = [
  ['500+', 'Families Supported'], ['1,200+', 'People Reached'],
  ['25+', 'Community Initiatives'], ['10+', 'Areas Served'],
]

const ImpactSection = () => (
  <section id="impact" className="section-padding bg-forest-950 text-white">
    <div className="container-main">
      <SectionHeading eyebrow="Our Impact" title="Every Contribution Creates a Difference" description="A clear picture of progress begins with transparent, verified reporting." light />
      <p className="mx-auto -mt-6 mb-9 max-w-xl rounded-md border border-gold-400/30 bg-white/5 px-4 py-2 text-center text-xs text-gold-400">Demo figures shown — replace with verified foundation data before publication.</p>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 lg:grid-cols-4">
        {stats.map(([value, label]) => <div key={label} className="bg-forest-950/70 px-4 py-9 text-center md:py-12"><strong className="text-3xl text-gold-400 md:text-[42px]">{value}</strong><p className="mt-2 text-sm text-white/70">{label}</p></div>)}
      </div>
      <div className="mt-12 grid items-stretch gap-6 md:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-lg bg-white p-7 text-slate-700 md:p-9"><Quote className="text-gold-500" /><blockquote className="mt-5 text-lg leading-8 text-forest-950">“Support gave our children more than school supplies—it gave their families renewed hope and a reason to believe in the future.”</blockquote><p className="mt-5 text-sm font-bold text-forest-700">Example community story</p><p className="mt-1 text-xs text-slate-500">Illustrative placeholder, not a real testimonial.</p></div>
        <div className="overflow-hidden rounded-lg"><img className="h-full min-h-[260px] w-full object-cover" src="https://images.unsplash.com/photo-1504159438883-0f25a47e70e1?auto=format&fit=crop&w=900&q=85" alt="Community members participating in a support initiative" /></div>
      </div>
    </div>
  </section>
)

export default ImpactSection
