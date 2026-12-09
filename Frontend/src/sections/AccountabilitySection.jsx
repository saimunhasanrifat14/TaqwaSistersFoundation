import { ArrowRight, ClipboardCheck, FileSpreadsheet, Megaphone, Wallet } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const steps = [
  { icon: Wallet, title: 'Donations are recorded.', text: 'The intended process is to maintain clear records of donations received.' },
  { icon: ClipboardCheck, title: 'Funds are allocated.', text: 'Contributions are intended to support approved programs and community priorities.' },
  { icon: FileSpreadsheet, title: 'Activities are documented.', text: 'Program activities and expenditures should be documented for internal review.' },
  { icon: Megaphone, title: 'Updates are shared.', text: 'Supporters should receive meaningful updates about planned work and progress.' },
]

const AccountabilitySection = () => (
  <section className="section-padding bg-forest-950">
    <div className="container-main">
      <SectionHeading eyebrow="Accountability" title="Trust is Earned Through Transparency" description="These are our intended operational principles. They describe how the foundation plans to maintain donor trust and responsible stewardship." light />
      <div className="grid gap-px overflow-hidden rounded-lg bg-white/10 md:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, text }, index) => <article key={title} className="bg-forest-950 p-7"><div className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-gold-400"><Icon size={20} /></span><span className="text-xs font-bold text-white/25">0{index + 1}</span></div><h3 className="mt-6 font-bold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-white/60">{text}</p></article>)}
      </div>
      <div className="mt-9 text-center"><button className="inline-flex items-center gap-2 rounded-md bg-gold-400 px-6 py-3.5 text-sm font-bold text-forest-950">Read Our Accountability Policy <ArrowRight size={16} /></button></div>
    </div>
  </section>
)
export default AccountabilitySection
