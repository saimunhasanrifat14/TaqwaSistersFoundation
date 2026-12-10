import { ArrowRight, HeartPulse, Home, PackageCheck, Umbrella } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const programs = [
  {
    icon: PackageCheck,
    title: 'Food Assistance',
    text: 'We provide essential food supplies to underprivileged families, especially during Ramadan and other difficult times.',
    number: '01',
    image: '/WhatWeDo/WhatWeDoIMG1.PNG',
  },
  {
    icon: Umbrella,
    title: 'Emergency Relief',
    text: 'During floods and natural disasters, we deliver essential food and emergency support to affected communities.',
    number: '02',
    image: '/WhatWeDo/WhatWeDoIMG2.PNG',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare Support',
    text: 'We help individuals who cannot afford essential medical treatment by supporting hospital bills and healthcare expenses.',
    number: '03',
    image: '/WhatWeDo/WhatWeDoIMG3.PNG',
  },
  {
    icon: Home,
    title: 'Livelihood Support',
    text: 'We provide income-generating resources, such as rickshaws, so individuals can support their families independently.',
    number: '04',
    image: '/WhatWeDo/WhatWeDoIMG4.PNG',
  },
]

const ProgramsSection = () => (
  <section id="programs" className="section-padding bg-cream-50">
    <div className="container-main">
      <SectionHeading
        eyebrow="OUR INITIATIVES"
        title="What We Do"
        description="We focus on practical support that addresses the essential needs of vulnerable individuals and families across Bangladesh."
      />

      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4">
        {programs.map(({ icon: Icon, title, text, number, image }) => (
          <article
            key={title}
            className="group min-w-[88%] snap-start overflow-hidden rounded-lg border border-slate-200/80 bg-white transition duration-300 sm:min-w-[46%] md:min-w-0 md:hover:-translate-y-1 md:hover:border-forest-700/30 md:hover:shadow-xl"
          >
            <div className="relative h-52 overflow-hidden md:h-48">
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest-950/55 to-transparent" />
              <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-sm font-bold text-forest-900">
                {number}
              </span>
              <div className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-md bg-forest-900 text-white shadow-lg">
                <Icon size={21} />
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-bold text-forest-950">{title}</h3>
              <p className="mt-3 min-h-24 text-sm leading-6 text-slate-600">{text}</p>
              <button className="mt-5 flex items-center gap-2 text-sm font-bold text-forest-700">
                Learn More <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default ProgramsSection
