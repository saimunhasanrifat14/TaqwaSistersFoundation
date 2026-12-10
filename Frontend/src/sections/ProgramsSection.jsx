import { ArrowRight, HeartPulse, Home, PackageCheck, Umbrella } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const programs = [
  { icon: PackageCheck, title: 'Food Assistance', text: 'Providing essential groceries and nutritious meals to families facing food insecurity.', number: '01' },
  { icon: Umbrella, title: 'Emergency Relief', text: 'Responding to urgent needs caused by floods, storms, fire, and other emergencies.', number: '02' },
  { icon: HeartPulse, title: 'Healthcare Support', text: 'Helping vulnerable people access basic medical care, medicines, and health support.', number: '03' },
  { icon: Home, title: 'Support for Families', text: 'Offering practical assistance for disadvantaged households to meet everyday needs.', number: '04' },
]

const ProgramsSection = () => (
  <section id="programs" className="section-padding bg-cream-50">
    <div className="container-main">
      <SectionHeading eyebrow="What We Do" title="Compassion Through Practical Action" description="Our programs are designed to respond to real needs while supporting lasting, community-led progress." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {programs.map(({ icon: Icon, title, text, number }) => (
          <article key={title} className="group relative overflow-hidden rounded-lg border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-forest-700/30 hover:shadow-xl">
            <span className="absolute right-5 top-4 text-4xl font-bold text-slate-100">{number}</span>
            <div className="grid h-12 w-12 place-items-center rounded-md bg-forest-900 text-white"><Icon size={23} /></div>
            <h3 className="mt-6 text-lg font-bold text-forest-950">{title}</h3>
            <p className="mt-3 min-h-[96px] text-sm leading-6 text-slate-600">{text}</p>
            <button className="mt-5 flex items-center gap-2 text-sm font-bold text-forest-700">Learn More <ArrowRight size={15} className="transition group-hover:translate-x-1" /></button>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default ProgramsSection
