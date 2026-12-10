import { ArrowRight, Heart, Play } from 'lucide-react'

const HeroSection = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section id="home" className="relative min-h-[720px] overflow-hidden pt-20">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(90deg, rgba(16,39,29,.96) 0%, rgba(16,39,29,.84) 45%, rgba(16,39,29,.24) 78%), url('https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1800&q=88')" }} />
      <div className="container-main relative flex min-h-[640px] items-center px-5 py-16">
        <div className="max-w-[650px] text-white">
          <div className="mb-6 flex items-center gap-3"><span className="h-px w-10 bg-red-500" /><p className="text-xs font-bold tracking-[0.22em] text-red-300">WITH YOU, HOPE REACHES BANGLADESH</p></div>
          <h1 className="max-w-[620px] text-4xl font-bold leading-[1.08] md:text-[58px]">Together, We Can Bring Dignity and Hope to Every Home.</h1>
          <p className="mt-6 max-w-[560px] text-base leading-8 text-white/80 md:text-lg">We stand beside poor and underprivileged families across Bangladesh—helping with food, healthcare, emergency needs, and practical support for a better tomorrow.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollTo('donate')} className="flex items-center justify-center gap-2 rounded-md bg-red-600 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-red-700">Donate Now <Heart size={17} /></button>
            <button onClick={() => scrollTo('about')} className="flex items-center justify-center gap-2 rounded-md border border-white/35 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-forest-950">Learn More <ArrowRight size={17} /></button>
          </div>
          <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-sm text-white/75"><span className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><Play size={14} fill="currentColor" /></span>Close to the people. Guided by compassion. Serving with care.</div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
