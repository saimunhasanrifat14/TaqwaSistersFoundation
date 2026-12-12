import { useState } from 'react'
import { Mail } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { contactConfig } from '../config/contactConfig'
import InstagramIcon from '../components/InstagramIcon'

const ContactSection = () => {
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="section-padding bg-cream-50">
      <div className="container-main">
        <SectionHeading eyebrow="Contact Us" title="Get in Touch With Us" description="Have questions about our work or want to support our mission? We’d love to hear from you and help you become part of our journey." />
        <div className="grid overflow-hidden rounded-xl bg-white shadow-[0_10px_40px_rgba(16,39,29,.07)] lg:grid-cols-[.75fr_1.25fr]">
          <div className="bg-forest-900 p-7 text-white md:p-10">
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <p className="mt-3 text-sm leading-6 text-white/65">Reach us by email or follow us on Instagram.</p>
            <div className="mt-8 space-y-6">
              <a href={`mailto:${contactConfig.email}`} className="flex items-center gap-4 text-sm text-white/85 hover:text-white">
                <Mail className="shrink-0 text-gold-400" size={20} />
                <span className="min-w-0 break-all">{contactConfig.email}</span>
              </a>
              <a
                href={contactConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-sm text-white/85 hover:text-white"
              >
                <InstagramIcon size={20} className="shrink-0 text-gold-400" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
          <form className="grid gap-5 p-7 md:grid-cols-2 md:p-10" onSubmit={submit}><label className="text-sm font-semibold text-forest-950">Name<input required className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3.5 outline-none focus:border-forest-700" placeholder="Your name" /></label><label className="text-sm font-semibold text-forest-950">Email<input required type="email" className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3.5 outline-none focus:border-forest-700" placeholder="you@example.com" /></label><label className="text-sm font-semibold text-forest-950 md:col-span-2">Message<textarea required rows="5" className="mt-2 w-full resize-none rounded-md border border-slate-200 px-4 py-3.5 outline-none focus:border-forest-700" placeholder="How can we help?" /></label><button type="submit" className="w-fit rounded-md bg-forest-900 px-6 py-3.5 text-sm font-bold text-white md:col-span-2">Send Message</button>{sent && <p className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 md:col-span-2" role="status">Thank you. Your message form is ready for backend connection.</p>}</form>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
