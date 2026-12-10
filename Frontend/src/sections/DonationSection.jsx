import { useMemo, useState } from 'react'
import { Check, CreditCard, Landmark, Upload, WalletCards } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const presetAmounts = [100, 500, 1000, 2000]

const DonationSection = () => {
  const [amount, setAmount] = useState(500)
  const [custom, setCustom] = useState(false)
  const [customAmount, setCustomAmount] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [payment, setPayment] = useState('')
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const [bank, setBank] = useState({ sender: '', reference: '', date: '' })

  const selectedAmount = custom ? Number(customAmount) : amount
  const formattedAmount = useMemo(() => Number.isFinite(selectedAmount) && selectedAmount > 0 ? `৳${selectedAmount.toLocaleString()}` : '—', [selectedAmount])

  const selectAmount = (value) => { setCustom(false); setAmount(value); setErrors((e) => ({ ...e, amount: '' })) }
  
  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!selectedAmount || selectedAmount < 1) next.amount = 'Please enter a valid donation amount.'
    if (!anonymous && !name.trim()) next.name = 'Please enter your name or select anonymous.'
    if (!email.trim()) next.email = 'Please enter your email address.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Please enter a valid email address.'
    if (!payment) next.payment = 'Please choose a payment method.'
    if (payment === 'Bank Transfer' && (!bank.sender.trim() || !bank.reference.trim() || !bank.date)) next.bank = 'Please complete the bank transfer details.'
    setErrors(next)
    if (Object.keys(next).length) return
    setNotice('Demo only: backend and payment gateway integration are not connected yet. No payment has been collected or claimed.')
  }

  const paymentOptions = [
    { name: 'bKash', sub: 'Mobile payment', icon: WalletCards },
    { name: 'Nagad', sub: 'Mobile payment', icon: CreditCard },
    { name: 'Bank Transfer', sub: 'Direct transfer', icon: Landmark },
  ]

  return (
    <section id="donate" className="section-padding bg-white">
      <div className="container-main">
        <SectionHeading eyebrow="Make a Donation" title="Your Support Can Change a Life" description="A small contribution can provide food, medical care, emergency relief, and livelihood opportunities for vulnerable communities in Bangladesh." />
        <form onSubmit={submit} noValidate className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_18px_60px_rgba(16,39,29,.09)]">
          <div className="grid lg:grid-cols-[1fr_350px]">
            <div className="p-6 md:p-9">
              <section><div className="mb-5 flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-forest-900 text-xs font-bold text-white">1</span><h3 className="font-bold text-forest-950">Select donation amount</h3></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {presetAmounts.map((value) => <button type="button" key={value} onClick={() => selectAmount(value)} className={`rounded-md border px-3 py-4 text-sm font-bold transition ${!custom && amount === value ? 'border-forest-800 bg-forest-900 text-white' : 'border-slate-200 text-slate-700 hover:border-forest-700'}`}>৳{value.toLocaleString()}</button>)}
                <button type="button" onClick={() => { setCustom(true); setErrors((e) => ({ ...e, amount: '' })) }} className={`rounded-md border px-3 py-4 text-sm font-bold transition ${custom ? 'border-forest-800 bg-forest-900 text-white' : 'border-slate-200 text-slate-700 hover:border-forest-700'}`}>Custom</button>
              </div>{custom && <div className="mt-3"><label className="text-sm font-semibold text-forest-950">Custom amount (৳)</label><input type="number" min="1" value={customAmount} onChange={(e) => setCustomAmount(e.target.value)} className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3.5 outline-none focus:border-forest-700" placeholder="Enter amount" /></div>}{errors.amount && <p className="mt-2 text-sm text-red-600">{errors.amount}</p>}</section>

              <section className="mt-9 border-t border-slate-100 pt-8"><div className="mb-5 flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-forest-900 text-xs font-bold text-white">2</span><h3 className="font-bold text-forest-950">Donor information</h3></div><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold text-forest-950">Full name<input value={name} onChange={(e) => setName(e.target.value)} disabled={anonymous} className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3 outline-none disabled:bg-slate-100" placeholder="Your full name" /></label><label className="text-sm font-semibold text-forest-950">Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3 outline-none" placeholder="you@example.com" /></label><label className="text-sm font-semibold text-forest-950 sm:col-span-2">Phone number <span className="font-normal text-slate-400">(optional)</span><input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-2 w-full rounded-md border border-slate-200 px-4 py-3 outline-none" placeholder="Phone number" /></label></div>{errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}{errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}<label className="mt-4 flex items-center gap-3 text-sm text-slate-700"><input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="h-4 w-4 accent-forest-800" />Make this donation anonymously.</label></section>

              <section className="mt-9 border-t border-slate-100 pt-8"><div className="mb-5 flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-forest-900 text-xs font-bold text-white">3</span><h3 className="font-bold text-forest-950">Choose payment method</h3></div><div className="grid gap-3 sm:grid-cols-3">{paymentOptions.map(({ name: option, sub, icon: Icon }) => <button type="button" key={option} onClick={() => setPayment(option)} className={`flex items-center gap-3 rounded-md border p-4 text-left transition ${payment === option ? 'border-forest-800 bg-emerald-50 ring-1 ring-forest-800' : 'border-slate-200 hover:border-forest-700'}`}><span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-slate-100 text-forest-800"><Icon size={20} /></span><span><strong className="block text-sm text-forest-950">{option}</strong><small className="text-slate-500">{sub}</small></span>{payment === option && <Check className="ml-auto text-forest-700" size={17} />}</button>)}</div>{errors.payment && <p className="mt-2 text-sm text-red-600">{errors.payment}</p>}
              {payment === 'Bank Transfer' && <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-5"><h4 className="font-bold text-amber-950">Bank account details</h4><p className="mt-2 text-sm text-amber-900">Bank Name: [Placeholder Bank] · Account: [0000000000] · Name: [Foundation Name]</p><p className="mt-2 text-xs font-bold text-amber-800">Bank transfers require manual verification and are not processed on this prototype.</p><div className="mt-4 grid gap-3 sm:grid-cols-3"><input value={bank.sender} onChange={(e) => setBank({ ...bank, sender: e.target.value })} placeholder="Sender's name" className="rounded-md border border-amber-200 bg-white px-3 py-3 text-sm" /><input value={bank.reference} onChange={(e) => setBank({ ...bank, reference: e.target.value })} placeholder="Transaction reference" className="rounded-md border border-amber-200 bg-white px-3 py-3 text-sm" /><input type="date" value={bank.date} onChange={(e) => setBank({ ...bank, date: e.target.value })} className="rounded-md border border-amber-200 bg-white px-3 py-3 text-sm" /></div><label className="mt-3 flex items-center gap-2 text-sm text-amber-950"><Upload size={16} />Receipt (optional)<input type="file" accept="image/*,.pdf" className="ml-auto max-w-[180px] text-xs" /></label>{errors.bank && <p className="mt-2 text-sm text-red-600">{errors.bank}</p>}</div>}
              {(payment === 'bKash' || payment === 'Nagad') && <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-600"><strong className="text-forest-950">Secure payment gateway coming soon.</strong><br />A {payment} gateway integration will be connected later. This prototype does not collect payment PINs or process payments.</div>}</section>
            </div>

            <aside className="bg-cream-50 p-6 md:p-8"><div className="sticky top-28"><p className="text-xs font-bold uppercase tracking-[0.16em] text-forest-700">Donation Summary</p><div className="mt-5 space-y-4 border-b border-slate-200 pb-5 text-sm"><div className="flex justify-between"><span className="text-slate-500">Amount</span><strong className="text-lg text-forest-950">{formattedAmount}</strong></div><div className="flex justify-between"><span className="text-slate-500">Payment method</span><strong className="text-forest-950">{payment || 'Not selected'}</strong></div><div className="flex justify-between"><span className="text-slate-500">Donor</span><strong className="text-right text-forest-950">{anonymous ? 'Anonymous' : name || 'Not provided'}</strong></div></div><button type="submit" className="mt-6 w-full rounded-md bg-gold-400 px-5 py-4 text-sm font-bold text-forest-950 transition hover:bg-gold-500">Donate Now</button>{notice && <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900" role="status">{notice}</div>}<p className="mt-4 text-center text-xs leading-5 text-slate-500">Frontend prototype only. No payment is collected on this page.</p></div></aside>
          </div>
        </form>
      </div>
    </section>
  )
}
export default DonationSection
