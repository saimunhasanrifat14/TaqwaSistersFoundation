import { CheckCircle2, FileCheck2, ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const allocations = [
  ['Direct Community Support', 70, 'bg-forest-800'],
  ['Education and Development', 15, 'bg-gold-400'],
  ['Emergency Response', 10, 'bg-emerald-700'],
  ['Administration and Operations', 5, 'bg-slate-400'],
]

const TransparencySection = () => (
  <section id="transparency" className="section-padding bg-white">
    <div className="container-main">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Financial Transparency" title="Your Donation, Put to Purpose" description="We believe every donor deserves to understand how their contribution supports our mission." align="left" />
          <div className="space-y-5">
            {allocations.map(([label, percent, color]) => <div key={label}><div className="mb-2 flex justify-between text-sm"><strong className="text-forest-950">{label}</strong><strong className="text-forest-700">{percent}%</strong></div><div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${color}`} style={{ width: `${percent}%` }} /></div></div>)}
          </div>
          <p className="mt-5 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"><strong>Illustrative placeholders:</strong> These allocations must be replaced with the foundation’s actual approved financial breakdown before publication.</p>
        </div>
        <div className="rounded-xl bg-cream-50 p-7 md:p-10">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-forest-900 text-white"><FileCheck2 /></div>
          <h3 className="mt-6 text-2xl font-bold text-forest-950">Clear records. Thoughtful stewardship.</h3>
          <p className="mt-4 leading-7 text-slate-600">Our intended practice is to document donations, allocate funds to approved programs, review expenditures, and share updates with supporters.</p>
          <div className="mt-6 space-y-3"><p className="flex items-start gap-3 text-sm text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-forest-700" />Donations are intended to be recorded and reviewed.</p><p className="flex items-start gap-3 text-sm text-slate-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-forest-700" />Program spending should align with approved plans.</p></div>
          <button className="mt-8 flex items-center gap-2 rounded-md bg-forest-900 px-5 py-3.5 text-sm font-bold text-white">Our Transparency Policy <ArrowRight size={16} /></button>
        </div>
      </div>
    </div>
  </section>
)

export default TransparencySection
