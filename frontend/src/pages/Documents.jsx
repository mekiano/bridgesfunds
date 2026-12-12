// Text-only pages, laid out like the original disclosure page.
import { Link } from 'react-router-dom'
import { wrap } from '../components/ui'
import {
  disclosureIntro,
  disclosurePoints,
  disclosureFooter,
} from '../data/disclosures';

const DocumentBanner = ({ eyebrow, title, intro }) => (
    <section className="bg-gradient-to-br from-forest to-forest-dark text-white">
      <div className={`${wrap} py-14 md:py-24`}>
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl leading-tight md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/75">{intro}</p>
      </div>
    </section>
)

const Document = ({ eyebrow, title, intro, points, icon }) => (
  <>
    <DocumentBanner eyebrow={eyebrow} title={title} intro={intro} />
    <section className="mx-auto max-w-3xl px-5 py-12 text-base md:py-16">
      <ol className="space-y-4">
        {points.map((point, n) => (
          <li key={point} className="flex gap-4 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-display font-bold text-brand">{n + 1}</span>
            <p className="pt-1.5 text-ink">{point}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-gradient-to-br from-sage/60 to-sage p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-center gap-4">
          <span className="text-3xl" aria-hidden="true">{icon}</span>
          <p className="font-bold text-ink">Questions about this page? Get in touch and we will be happy to help.</p>
        </div>
        <Link to="/contact" className="shrink-0 rounded-full bg-forest px-7 py-2.5 font-bold text-white transition hover:bg-forest-dark">Contact us</Link>
      </div>
    </section>
  </>
)

export const Disclosure = () => (
  <>
    <DocumentBanner eyebrow="Please read" title="Important Disclosure"
      intro="BridgeFunds is an investment platform. Read these limitations before using the portal." />
    <article className="mx-auto max-w-[52rem] space-y-5 px-5 py-12 text-sm leading-relaxed text-ink md:py-16 md:text-base">
      <div className="space-y-6">
  <p>{disclosureIntro}</p>

  <ol className="list-inside list-decimal space-y-4 marker:font-semibold marker:text-forest">
    {disclosurePoints.map((point, index) => (
      <li key={index}>{point}</li>
    ))}
  </ol>

  <p>{disclosureFooter}</p>
</div>
      <p>Questions about this disclosure? <Link to="/contact" className="font-semibold text-forest underline underline-offset-4">Contact BridgeFunds support</Link>.</p>
    </article>
  </>
)

export function CompanyCompliance() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b-4 border-gold/70 bg-gradient-to-br from-forest to-forest-dark text-white">
        <img src={`${import.meta.env.BASE_URL}images/compliance-background.jpg`} alt=""
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-[center_76%] opacity-65 brightness-65 [mask-image:linear-gradient(to_left,black,transparent)] md:w-3/5" />
        <div aria-hidden="true" className="absolute -top-28 -right-16 -z-10 size-96 rounded-full border border-gold/30 md:-right-8 md:size-[32rem]" />
        <div aria-hidden="true" className="absolute -top-12 -right-24 -z-10 size-80 rounded-full border border-gold/25 md:size-[28rem]" />
        <div className={`${wrap} py-14 md:py-20`}>
          <p className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-gold">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />Company documents
          </p>
          <h1 className="max-w-2xl text-4xl leading-tight md:text-5xl">Company Certificate of Compliance</h1>
        </div>
      </section>
      <section className="bg-gradient-to-br from-paper via-paper to-sage/80">
        <div className={`${wrap} grid items-center gap-8 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] md:gap-16 md:py-16`}>
          <div className="max-w-md border-l-2 border-gold pl-5 md:pl-7">
            <h2 className="text-2xl text-forest md:text-3xl">Certificate availability</h2>
            <p className="mt-3 text-ink/80">The certificate is displayed on this page for reference..</p>
            <Link to="/contact" className="mt-5 inline-flex font-semibold text-forest underline underline-offset-4">Contact support</Link>
          </div>
          <div className="relative mx-auto w-full max-w-sm rounded-2xl border border-gold/75 bg-forest p-3 shadow-xl sm:p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-xl border border-gold/45"
          />

          <img
            src="/images/cert.jpg"
            alt="Profile portrait"
            className="aspect-[3/4] w-full rounded-lg border border-gold/50 object-cover object-top"
          />
        </div>
          {/* <div className="relative mx-auto w-full max-w-sm rounded-2xl border border-gold/75 bg-forest p-3 shadow-xl sm:p-4">
            <div aria-hidden="true" className="pointer-events-none absolute inset-1.5 rounded-xl border border-gold/45" />
            <div aria-hidden="true" className="aspect-[3/4] w-full rounded-lg border border-gold/50 bg-white" />
          </div> */}
        </div>
      </section>
    </>
  )
}

export function OperatingStatus({ license = false }) {
  return <Document eyebrow="" icon="📄"
    title={license ? 'Certificate Of License' : 'Certificate of Operation'}
    intro={license
      ? ''
      : ''}
    points={[
      '',
      'The platform trade on external markets, or execute cryptocurrency transfers.',
    ]} />
}

export function CryptoGuide() {
  return (
    <section className="bg-sage/35 px-5 py-14 md:py-20">
      <h1 className="mx-auto max-w-xl text-center text-4xl leading-tight text-forest md:text-5xl">How to Buy Crypto</h1>
      <div className="mx-auto mt-9 grid max-w-2xl items-start gap-8 sm:grid-cols-2 md:mt-12 md:gap-12">
        <div>
          <h2 className="text-2xl leading-tight text-forest md:text-3xl">Learn how crypto purchases work</h2>
          <p className="mt-4 leading-relaxed">A crypto purchase exchanges money for a digital asset. Prices and fees can change, and transfers can be irreversible.</p>
          {/* <p className="mt-3 leading-relaxed">BridgeFunds lets you practise with simulated USDT. You can explore the deposit process without making a purchase or sending real funds.</p> */}
          <Link to="/how-to-enroll" className="mt-6 inline-block rounded-full bg-forest px-6 py-2.5 font-bold text-white hover:bg-forest-dark">View the Guide</Link>
        </div>
        <img src={`${import.meta.env.BASE_URL}images/crypto-guide.jpg`} alt="A woman smiling at a phone"
          width="736" height="1104" loading="lazy"
          className="mx-auto block h-auto w-full max-w-[15rem] rounded-2xl shadow-[6px_6px_0_var(--color-forest)] sm:mx-0 sm:justify-self-end" />
      </div>
    </section>
  )
}
