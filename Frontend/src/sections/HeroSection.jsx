import { ArrowRight, Heart, Play } from 'lucide-react'

const HeroSection = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section id="home" className="relative min-h-[720px] overflow-hidden pt-20">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(90deg, rgba(16,39,29,.94) 0%, rgba(16,39,29,.82) 42%, rgba(16,39,29,.18) 78%), url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=88')" }} />
      <div className="container-main relative flex min-h-[640px] items-center px-5 py-16">
        <div className="max-w-[650px] text-white">
          <div className="mb-6 flex items-center gap-3"><span className="h-px w-10 bg-gold-400" /><p className="text-xs font-bold tracking-[0.22em] text-gold-400">TOGETHER, WE CAN MAKE A DIFFERENCE</p></div>
          <h1 className="max-w-[620px] text-4xl font-bold leading-[1.08] md:text-[58px]">Small Acts of Kindness Can Create a Better Tomorrow.</h1>
          <p className="mt-6 max-w-[560px] text-base leading-8 text-white/80 md:text-lg">Your support helps us provide essential resources, education, healthcare, and emergency assistance to vulnerable communities.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollTo('donate')} className="flex items-center justify-center gap-2 rounded-md bg-gold-400 px-7 py-4 text-sm font-bold text-forest-950 transition hover:bg-gold-500">Donate Now <Heart size={17} /></button>
            <button onClick={() => scrollTo('about')} className="flex items-center justify-center gap-2 rounded-md border border-white/35 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-forest-950">Discover Our Mission <ArrowRight size={17} /></button>
          </div>
          <div className="mt-10 flex items-center gap-3 border-t border-white/15 pt-6 text-sm text-white/75"><span className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><Play size={14} fill="currentColor" /></span>Every contribution matters. Every action creates impact.</div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
