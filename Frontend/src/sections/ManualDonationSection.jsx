import { useEffect, useState } from 'react'
import { Check, Copy, Landmark, QrCode, ShieldCheck, Smartphone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { donationConfig } from '../config/donationConfig'

const venmoSteps = [
  'Open the Venmo app.',
  'Scan our QR code.',
  'Enter your donation amount.',
  'Review the recipient and confirm your payment.',
]

const zelleSteps = [
  'Open your mobile banking app.',
  'Select Zelle.',
  'Enter our enrolled email address.',
  'Enter your contribution amount and confirm.',
]

const ManualDonationSection = () => {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timeout = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timeout)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(donationConfig.zelleEmail)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = donationConfig.zelleEmail
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
  }

  return (
    <section id="donate" className="section-padding overflow-hidden bg-cream-50">
      <div className="container-main">
        <SectionHeading
          eyebrow="Ways to Donate"
          title="Your Support Can Change Lives"
          description="Your generosity helps us support struggling families and individuals across Bangladesh. Choose your preferred method below to make a difference."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_16px_50px_rgba(16,39,29,.08)] transition duration-300 hover:-translate-y-1 hover:border-forest-700/30 hover:shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 md:px-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-[#008CFF] text-xl font-black text-white shadow-sm" aria-hidden="true">V</span>
                <span className="text-xl font-black tracking-tight text-forest-950">venmo</span>
              </div>
              <Smartphone className="text-forest-700" size={22} aria-hidden="true" />
            </div>

            <div className="grid flex-1 gap-7 p-6 md:p-8 sm:grid-cols-[minmax(190px,240px)_1fr]">
              <div>
                <p className="mb-3 text-sm font-bold text-slate-700">Scan with the Venmo app</p>
                <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-slate-200 bg-white p-3 shadow-inner">
                  <img
                    src={donationConfig.venmoQrImage}
                    alt="Venmo QR code for Taqwa Sisters Foundation"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-forest-950">Donate with Venmo</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Scan our QR code using the Venmo app to send a contribution directly.
                </p>

                <ol className="mt-5 space-y-3" aria-label="Venmo donation instructions">
                  {venmoSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream-100 text-xs font-bold text-forest-900">{index + 1}</span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mx-6 mb-6 flex items-start gap-2 rounded-lg border border-slate-200 bg-cream-50 px-4 py-3 text-xs leading-5 text-slate-600 md:mx-8">
              <QrCode className="mt-0.5 shrink-0 text-forest-700" size={16} aria-hidden="true" />
              <p>If you are viewing this QR code on your own phone, save the image and scan it using another device.</p>
            </div>
          </article>

          <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_16px_50px_rgba(16,39,29,.08)] transition duration-300 hover:-translate-y-1 hover:border-forest-700/30 hover:shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 md:px-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-[#471E99] text-lg font-black text-white shadow-sm" aria-hidden="true">Z</span>
                <span className="text-xl  font-bold tracking-tight">zelle</span>
              </div>
              <Landmark className="text-forest-700" size={22} aria-hidden="true" />
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-8">
              <h3 className="text-2xl font-bold text-forest-950">Donate with Zelle</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Send money directly through your participating US bank&apos;s mobile app.
              </p>

              <div className="mt-6 rounded-lg border border-slate-200 bg-cream-50 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest-700">Zelle email address</p>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <strong className="min-w-0 flex-1 break-all text-base text-forest-950 sm:text-lg">{donationConfig.zelleEmail}</strong>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-forest-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-forest-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2 md:min-h-9 md:px-2.5 md:py-1.5 md:text-xs"
                    aria-label="Copy Zelle email address"
                  >
                    {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    {copied ? 'Copied!' : 'Copy Email'}
                  </button>
                </div>
                <span className="sr-only" role="status" aria-live="polite">{copied ? 'Zelle email copied to clipboard' : ''}</span>
              </div>

              <ol className="mt-7 space-y-3" aria-label="Zelle donation instructions">
                {zelleSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cream-100 text-xs font-bold text-forest-900">{index + 1}</span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>

        <div className="mt-7 flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-5 py-4 text-sm leading-6 text-slate-600 shadow-sm md:px-6">
          <ShieldCheck className="mt-0.5 shrink-0 text-forest-700" size={20} aria-hidden="true" />
          <p>Every contribution helps us provide meaningful support to people facing difficult circumstances in Bangladesh. Please verify the recipient&apos;s name before completing your transfer.</p>
        </div>
      </div>
    </section>
  )
}

export default ManualDonationSection
