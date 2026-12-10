import { useEffect, useState } from 'react'
import { HeartHandshake, Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'],
  ['About Us', 'about'],
  ['What We Do', 'programs'],
  ['Our Activities', 'activities'],
  ['Donate', 'donate'],
  ['Contact', 'contact'],
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'border-b border-slate-200/70 bg-white/95 shadow-sm backdrop-blur-md' : 'bg-white/95'}`}>
      <nav className="container-main flex h-20 items-center justify-between px-5">
        <button onClick={() => scrollTo('home')} className="flex items-center gap-3 text-left" aria-label="Go to homepage">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-forest-900 text-white"><HeartHandshake size={23} /></span>
          <span><strong className="block text-lg leading-none text-forest-950">Hope Foundation</strong><small className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">Compassion in action</small></span>
        </button>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)} className="text-sm font-semibold text-slate-700 transition hover:text-forest-700">{label}</button>)}
          <button onClick={() => scrollTo('donate')} className="rounded-md bg-forest-900 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-forest-700">Donate Now</button>
        </div>
        <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 text-forest-950 lg:hidden" aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="border-t border-slate-100 bg-white px-5 pb-5 lg:hidden">
        <div className="container-main flex flex-col">
          {links.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)} className="border-b border-slate-100 py-4 text-left text-sm font-semibold text-slate-700">{label}</button>)}
          <button onClick={() => scrollTo('donate')} className="mt-4 rounded-md bg-forest-900 py-3.5 text-sm font-bold text-white">Donate Now</button>
        </div>
      </div>}
    </header>
  )
}

export default Navbar
