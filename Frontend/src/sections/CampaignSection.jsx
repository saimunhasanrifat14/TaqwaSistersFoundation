import { ArrowRight } from 'lucide-react'

const campaign = {
  label: 'Running Campaign',
  title: 'Winter Blanket Drive',
  description: 'Help bring warmth and comfort to families in need across Bangladesh this winter.',
  image: '/RunningCampaign/runningcampaignIMG.png',
}

const CampaignSection = () => (
  <section
    aria-labelledby="running-campaign-title"
    className="campaign-banner"
    style={{
      '--campaign-banner-image': `url("${campaign.image}")`,
    }}
  >
    <div aria-hidden="true" className="campaign-banner__fade" />
    <div aria-hidden="true" className="campaign-banner__image" />

    <div className="campaign-banner__content">
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">
        {campaign.label}
      </span>

      <h2 id="running-campaign-title" className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
        {campaign.title}
      </h2>

      <p className="mt-4 max-w-md text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
        {campaign.description}
      </p>

      <div className="campaign-banner__actions">
        <button
          type="button"
          onClick={() => document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-forest-900 transition hover:bg-cream-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-900"
        >
          Donate Now <ArrowRight size={16} aria-hidden="true" />
        </button>
        <a
          href="#activities"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/60 bg-transparent px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-900"
        >
          Learn More
        </a>
      </div>
    </div>
  </section>
)

export default CampaignSection
