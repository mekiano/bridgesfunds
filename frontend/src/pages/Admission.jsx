import { Button, Eyebrow, wrap } from '../components/ui'

const steps = [
  ['Automatic Recurring Investments', 'Set your recurring investments and make a habit out of investing. Try $100 a day.'],
  ['Automatic Portfolio Rebalancing', 'We will adjust your Base portfolio as needed to help keep your allocations on track with your long-term money goals'],
  ['Automatic Dividend Reinvesting', 'If you receive dividends (payouts) from your investments, they are automatically reinvested'],
]

const topics = ['Integrating Trained A.I', 'Investing', 'Retiring', 'Child Support', 'Loan']
const images = `${import.meta.env.BASE_URL}images/`

export default function Admission() {
  return (
    <div className="bg-paper">
      <section className={`${wrap} py-12 md:py-16`}>
        <h1 className="max-w-2xl text-4xl leading-tight text-forest md:text-5xl">Ready to enroll?<br />We hope to meet you soon</h1>
        <p className="mt-4 max-w-xl leading-relaxed">Become a better investor on the go, right in the app BridgeFunds was built to give everyone the tools of wealth-building. Whether you’re new to investing or planning for your family’s future, we bundle our products, tools, and education into subscription tiers — each curated to meet you on whichever stage of life you’re in.</p>

        <div className="mt-9 border-t border-forest/50 pt-7">
          <Eyebrow>The process</Eyebrow>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map(([name, text]) => (
              <article key={name} className="rounded-xl border border-forest/50 p-4">
                <h2 className="text-base text-forest">{name}</h2>
                <p className="mt-2 text-sm leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-gradient-to-b from-white from-50% to-paper to-50%">
        <div className={`${wrap} grid items-start justify-items-center gap-6 sm:grid-cols-2 md:gap-14`}>
          <img src={`${images}programme-market-chart.jpg`} alt="Red and green candlesticks on a market chart" width="720" height="1280"
            loading="lazy" className="aspect-[4/3] w-full max-w-sm rounded-2xl object-cover sm:mt-4" />
          <img src={`${images}programme-investing-phone.webp`} alt="Illustrative investment chart displayed on a phone"
            loading="lazy" className="aspect-square w-full max-w-sm object-contain" />
        </div>
      </div>

      <section className={`${wrap} grid items-start gap-6 py-12 md:grid-cols-2 md:gap-14 md:py-16`}>
        <div>
          <h2 className="text-3xl text-forest md:text-4xl">Standards &amp; Safety</h2>
          <p className="my-4 max-w-md">As a leading Forex broker, we uphold the highest standards of regulation and compliance. We are also strictly audited and keep all client funds in a segregated trust account, to ensure your money is protected</p>
          <Button>Get Started</Button>
        </div>
        <ul className="space-y-2 border-t border-forest/30 pt-4 text-sm">
          {topics.map(topic => (
            <li key={topic} className="flex items-center gap-2">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-forest text-xs font-bold text-white" aria-hidden="true">✓</span>
              {topic}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
