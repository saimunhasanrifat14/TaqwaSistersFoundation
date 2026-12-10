import { useState } from 'react'
import { ArrowLeft, ArrowRight, Image } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

// Replace these editable placeholders with approved photos and activity details.
const activities = [
  {
    title: 'Community Food Assistance',
    description: 'Example activity layout for showing food and essential supply distribution in a community.',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Support for Flood-Affected Families',
    description: 'Example activity layout for documenting emergency support and relief work.',
    image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1400&q=85',
  },
  {
    title: 'Healthcare Outreach',
    description: 'Example activity layout for volunteers supporting basic medical needs.',
    image: 'https://images.unsplash.com/photo-1576765608866-5b51046452be?auto=format&fit=crop&w=1400&q=85',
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
          eyebrow="Previous Work"
          title="Activities Close to Our Communities"
          description="A simple gallery for sharing approved stories and photographs of the foundation’s work."
        />
        <p className="mx-auto -mt-7 mb-8 max-w-2xl rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-center text-xs leading-5 text-amber-900">
          Sample gallery only — replace all images and descriptions with verified foundation activities before publication.
        </p>

        <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-cream-50 lg:grid-cols-[1.45fr_.55fr]">
          <div className="relative min-h-95 md:min-h-120">
            <img key={activity.image} src={activity.image} alt="Placeholder humanitarian activity" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-forest-950/80 to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-forest-900"><Image size={14} /> Activity gallery placeholder</div>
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
                    key={item.title}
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
