import { useState } from 'react'
import { ArrowLeft, ArrowRight, Image } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const activities = [
  {
    title: 'Winter Blanket Drive',
    description: 'Providing warm blankets to families in need across Bangladesh.',
    image: '/PreviousWork/PreviousWorkIMG1.jpg',
  },
  {
    title: 'Emergency Relief',
    description: 'During floods and natural disasters, we deliver essential food and emergency support to affected communities.',
    image: '/PreviousWork/PreviousWorkIMG2.jpg',
  },
  {
    title: 'Clean Drinking Water',
    description: 'Installing water taps in communities to improve access to clean drinking water.',
    image: '/PreviousWork/PreviousWorkIMG3.jpg',
  },
  {
    title: 'Livelihood Support',
    description: 'Providing rickshaws to individuals so they can earn an income and support their families.',
    image: '/WhatWeDo/WhatWeDoIMG4.PNG',
  },
  {
    title: 'Medical Assistance',
    description: 'Helping people who cannot afford medical treatment by supporting their hospital bills and healthcare expenses.',
    image: '/WhatWeDo/WhatWeDoIMG3.PNG',
  },
]

const ActivityGallery = () => {
  const [current, setCurrent] = useState(0)
  const previous = () => setCurrent((index) => (index - 1 + activities.length) % activities.length)
  const next = () => setCurrent((index) => (index + 1) % activities.length)
  const activity = activities[current]

  return (
    <section id="activities" className="section-padding bg-white">
      <div className="container-main">
        <SectionHeading
          eyebrow="OUR WORK"
          title="Our Work in Bangladesh"
          description="A look at practical support provided to individuals and families across Bangladesh."
        />

        <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-cream-50 lg:grid-cols-[1.45fr_.55fr]">
          <div className="relative min-h-95 md:min-h-120">
            <img key={activity.image} src={activity.image} alt={activity.title} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-forest-950/80 to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-forest-900"><Image size={14} /> Foundation activity</div>
          </div>
          <div className="flex flex-col justify-between p-7 md:p-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">Featured activity</p>
              <h3 className="mt-4 text-2xl font-bold leading-tight text-forest-950">{activity.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{activity.description}</p>
            </div>
            <div className="mt-8">
              <div className="mb-5 flex gap-2">
                {activities.map((item, index) => (
                  <button
                    key={`${item.title}-${index}`}
                    type="button"
                    aria-label={`Show activity ${index + 1}`}
                    onClick={() => setCurrent(index)}
                    className={`h-1.5 flex-1 rounded-full transition ${index === current ? 'bg-red-600' : 'bg-slate-300'}`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-500">{String(current + 1).padStart(2, '0')} / {String(activities.length).padStart(2, '0')}</span>
                <div className="flex gap-2">
                  <button type="button" onClick={previous} aria-label="Previous activity" className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 text-forest-900 transition hover:border-forest-900 hover:bg-forest-900 hover:text-white"><ArrowLeft size={18} /></button>
                  <button type="button" onClick={next} aria-label="Next activity" className="grid h-11 w-11 place-items-center rounded-full bg-forest-900 text-white transition hover:bg-forest-700"><ArrowRight size={18} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ActivityGallery
