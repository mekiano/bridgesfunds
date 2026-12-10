import PublicImage from '../components/PublicImage'
import { Button, Eyebrow, card, photo, wrap } from '../components/ui'

const strengths = [
  ['Independent thinking', 'Compare different portfolio choices and explain what drives the outcome.'],
  ['Repeatable practice', 'Run a scenario again after changing a single assumption.'],
  ['Clear assumptions', 'Review the objective, starting balance, and conditions up front.'],
  ['Reflection after each scenario', 'Review what changed and what the model left out.'],
]

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest text-white">
        <PublicImage name="Page banner" decorative className="absolute inset-0 h-full opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/90 to-forest-dark/40" />
        <div className={`${wrap} relative py-20 md:py-32`}>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">About us</p>
          <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">Plus more ways to trade, invest and learn</h1>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-20`}>
        <div className="relative">
          <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-sage md:block" aria-hidden="true" />
          <PublicImage src={`${import.meta.env.BASE_URL}images/about-speaker.jpg`}
            alt="A speaker addressing an audience from a podium"
            className={`relative aspect-[4/5] object-top ${photo}`} />
        </div>
        <div>
          {/* <Eyebrow>Who we are</Eyebrow> */}
          <h2 className="text-3xl text-ink md:text-4xl">Because when you succeed, we all do.</h2>
          <p className="mt-6">Your success is our success. We're committed to making trading accessible, not overwhelming. Our user-friendly tools are built to simplify the process, empowering you to focus on your goals, not technical hurdles.</p>
          <p className="mt-4">We believe technology should serve people, and that's reflected in every aspect of our platform.</p>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${wrap} py-14 text-center md:py-20`}>
          <Eyebrow>SUPER RELIABLE</Eyebrow>
          <h2 className="mx-auto max-w-2xl text-4xl text-ink md:text-5xl">Switch to BridgeFunds today and experience the difference</h2>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 text-left md:grid-cols-2">
            {strengths.map(([name, text], n) => (
              <div key={name} className={`${card} flex gap-5 bg-paper p-7`}>
                <span className="font-display text-3xl font-bold text-gold/70">{String(n + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-xl text-ink">{name}</h3>
                  <p className="mt-2 text-base">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} grid items-center gap-7 py-12 md:grid-cols-[1fr_1.1fr_1fr] md:py-20`}>
        <div>
          <h2 className="text-3xl text-ink md:text-4xl">What We Believe</h2>
          <p className="mt-4">We empower individuals with the same tools as major institutions. Our cutting-edge platform offers accessible trading in stocks, options, and beyond, with a secure and customizable experience tailored to your unique needs.</p>
        </div>
        <PublicImage src={`${import.meta.env.BASE_URL}images/about-beliefs.jpg`}
          alt="A smiling woman in a navy blazer"
          className="mx-auto aspect-[2/3] max-w-[18rem] rounded-xl" />
        <blockquote className="text-ink">
          <span className="font-display text-5xl leading-none text-forest" aria-hidden="true">“</span>
          <p className="text-lg leading-relaxed">We are investment managers, entrusted with daily decisions that impact savers and investors globally</p>
          <footer className="mt-4 text-sm font-bold text-forest">Jennifer Marie</footer>
        </blockquote>
      </section>

      <section aria-label="Our vision and mission" className="mx-auto max-w-3xl px-5 pb-12 md:pb-20">
        {[
          ['Our Vision', 'Our vision is to become the leading global trading platform, recognized for our innovative technology, world-class service, and commitment to excellence. We aspire to provide our clients with the most comprehensive and advanced trading solutions available, and to be a trusted partner in their financial success. We aim to create a culture of growth, diversity, and inclusivity, where our team members can thrive and our clients can achieve their full potential.'],
          ['Our Mission', 'Our mission is to empower our clients to make informed trading decisions and to provide them with the tools and resources necessary to achieve their financial goals. We strive to create a seamless and secure trading environment that promotes transparency, trust, and collaboration'],
        ].map(([name, text]) => (
          <div key={name} className="grid gap-3 border-b border-forest/40 py-7 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:py-9">
            <h2 className="text-sm font-bold uppercase tracking-widest text-forest">{name}</h2>
            <p className="text-lg leading-relaxed text-ink md:text-xl">{text}</p>
          </div>
        ))}
      </section>

      <section className="bg-gradient-to-br from-forest to-forest-dark py-14 text-center text-white md:py-20">
        <div className={wrap}>
          <h2 className="text-4xl md:text-5xl">Give your money the chance to work as hard as you do</h2>
          <p className="mx-auto mt-5 max-w-2xl text-white/75">At our trading company, we are committed to transparency, trust, and collaboration. We work tirelessly to ensure that our clients have access to the latest news, research, and market insights so that they can make informed trading decisions. We also pride ourselves on our commitment to security, utilizing the latest technology and best practices to keep our clients’ information and assets safe.
We are dedicated to providing our clients with a seamless, innovative, and world-class trading experience. We believe everyone deserves the opportunity to achieve their financial goals, and we are here to help you do that. Thank you for choosing our trading investment website as your partner in financial success.</p>
        </div>
      </section>

      <section className={`${wrap} py-12 md:py-20`}>
        <div className="rounded-3xl border border-ink/10 bg-white p-8 text-center shadow-sm md:p-12">
          <h3 className="text-3xl text-ink">How to get started</h3>
          <p className="my-5">Have a question about registration, login, or the deposit process?</p>
          <Button to="/contact">Contact support</Button>
        </div>
      </section>

      <section className="bg-sage/35 px-5 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-sm font-bold uppercase tracking-widest text-forest">Financial solutions for every step in life</h2>
          <figure className="relative mt-7 grid items-end sm:mt-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-8 rounded-2xl border border-forest/40 bg-white" />
            <img src={`${import.meta.env.BASE_URL}images/about-financial-education.jpg`}
              alt="A woman wearing a burgundy blazer" width="411" height="617" loading="lazy"
              className="relative mx-auto w-full max-w-56 rounded-xl sm:mb-px sm:ml-px" />
            <div className="relative self-center p-7 sm:p-9 sm:pt-14">
              <span className="text-5xl leading-none text-forest" aria-hidden="true">“</span>
              <blockquote className="text-lg leading-relaxed text-ink">
                <p>Investing for the future is as important to us as it to you. And that means it deserves active management - the best people using the smartest tools, latest data and canniest insights.</p>
              </blockquote>
              <figcaption className="mt-4 text-sm font-bold text-forest">Gloria Johnson</figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-forest-dark text-center text-white">
        <img src={`${import.meta.env.BASE_URL}images/about-family-learning.webp`} alt="" loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[65%_center]" />
        <div className="absolute inset-0 -z-10 bg-forest-dark/60" aria-hidden="true" />
        <div className="mx-auto max-w-2xl px-5 py-16 md:py-24">
          <h2 className="text-3xl md:text-5xl">We have a place for our future generation</h2>
          <p className="mx-auto my-5 max-w-xl">Create a trading account for your kids and allow them to leave the life they desire in the future by building the foundation for them now.</p>
          <Button to="/how-to-enroll">Enroll your kid</Button>
        </div>
      </section>
    </>
  )
}
