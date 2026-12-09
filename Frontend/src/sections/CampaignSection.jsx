import { ArrowRight, CalendarDays } from 'lucide-react'

const CampaignSection = () => {
  const raised = 185000
  const target = 300000
  const percent = Math.min(Math.round((raised / target) * 100), 100)
  const scrollToDonate = () => document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section className="section-padding bg-cream-50">
      <div className="container-main overflow-hidden rounded-xl bg-white shadow-[0_12px_45px_rgba(16,39,29,.08)]">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[390px]"><img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85" alt="Students learning in a classroom" /><span className="absolute left-6 top-6 rounded-md bg-white px-4 py-2 text-xs font-bold text-forest-900">Featured Campaign</span></div>
          <div className="flex flex-col justify-center p-7 md:p-12"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-forest-700"><CalendarDays size={16} /> Education Support</p><h2 className="mt-4 text-3xl font-bold leading-tight text-forest-950 md:text-[40px]">Help a Child Continue Their Education</h2><p className="mt-5 leading-7 text-slate-600">Help provide school fees, books, uniforms, and learning materials for children who deserve a safe and supported path to education.</p>
          <div className="mt-7"><div className="mb-3 flex items-end justify-between"><div><strong className="text-2xl text-forest-950">৳{raised.toLocaleString()}</strong><span className="text-sm text-slate-500"> raised</span></div><span className="text-sm font-bold text-forest-700">{percent}%</span></div><div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gold-500" style={{ width: `${percent}%` }} /></div><p className="mt-3 text-sm text-slate-500">Target: <strong className="text-slate-700">৳{target.toLocaleString()}</strong></p></div>
          <button onClick={scrollToDonate} className="mt-7 flex w-fit items-center gap-2 rounded-md bg-forest-900 px-6 py-4 text-sm font-bold text-white transition hover:bg-forest-700">Donate to This Campaign <ArrowRight size={16} /></button><p className="mt-3 text-xs text-slate-400">Sample campaign figures — update with approved campaign data.</p></div>
        </div>
      </div>
    </section>
  )
}
export default CampaignSection
