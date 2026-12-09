const SectionHeading = ({ eyebrow, title, description, align = 'center', light = false }) => (
  <div className={`${align === 'center' ? 'mx-auto text-center' : ''} mb-10 md:mb-12 max-w-2xl`}>
    {eyebrow && <p className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${light ? 'text-gold-400' : 'text-forest-700'}`}>{eyebrow}</p>}
    <h2 className={`text-3xl font-bold leading-tight md:text-[42px] ${light ? 'text-white' : 'text-forest-950'}`}>{title}</h2>
    {description && <p className={`mt-5 leading-7 ${light ? 'text-white/75' : 'text-slate-600'}`}>{description}</p>}
  </div>
)

export default SectionHeading
