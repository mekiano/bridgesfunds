import { Button, Eyebrow, wrap } from '../components/ui'

const images = `${import.meta.env.BASE_URL}images/`
const benefits = [
  ['↔', 'Earn Monthly Rewards', 'With an active business account of $50,000 or more, you can receive 5% of your staked amount monthly, giving your investments a consistent boost'],
  ['◎', 'Access High-Value Loans', 'Enjoy the opportunity to secure loans starting from $1,000,000 based on the amount you have staked, giving your business the capital it needs to thrive'],
  ['✓', 'Exclusive Business Insights', 'As a business account holder, you will receive priority access to direct updates and vital information from the company, keeping you ahead of the curve.'],
]

const rows = [
  {
    title: 'Account Security at BridgeFunds',
    description: 'At BridgeFunds, your security is our top priority. We’ve implemented advanced systems and protocols to ensure your business account is protected from risks and unauthorized access.',
    image: 'business-office.webp',
    alt: 'A person working on a laptop in an office',
  },
  {
    title: 'Two-Factor Authentication',
    description: 'Enable two-factor authentication under Account settings to require a verification code at sign-in. Keep your recovery codes somewhere safe.',
    image: 'topic-trading.webp',
    alt: 'A person reviewing charts on a tablet',
  },
  {
    title: 'Support Team',
    description: 'Our 24/7 support team is always available to assist with any security concerns or inquiries, ensuring you have peace of mind while managing your account.',
    image: 'business-support.jpg',
    alt: 'People wearing headsets at their desks',
    action: { to: '/contact', label: 'Contact Support' },
  },
  {
    title: 'Security & Protection',
    description: 'GITLimited, Later & Early accounts are SIPC-insured up to $500,000. SIPC does not protect against market risk, which is the risk inherent in a fluctuating market',
    image: 'business-protection.jpg',
    alt: 'A shield inside a safe in front of market chart graphics',
    action: { to: '/important-disclosure', label: 'Read the Disclosure' },
  },
]

export default function BusinessAccount() {
  return (
    <>
      <section className="bg-sage/35">
        <div className={`${wrap} py-12 md:py-16`}>
          <header className="mx-auto mb-6 max-w-3xl md:mb-8">
            <Eyebrow>Our Program</Eyebrow>
            <h1 className="text-4xl leading-tight text-forest md:text-5xl">Maximize Your Earnings with Our Exclusive Business Account</h1>
          </header>
          <img src={`${images}business-meeting.jpg`} alt="A presenter giving a strategy update to a team"
            width="1024" height="1024" className="mx-auto aspect-[16/9] w-full max-w-3xl rounded-2xl object-cover object-[center_35%]" />

          <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:mt-16 md:grid-cols-2">
            <div>
              <Eyebrow>Why Business Account</Eyebrow>
              <h2 className="text-3xl text-forest md:text-4xl">Unlock the potential of your business account today and enjoy premium rewards</h2>
              <p className="my-4 leading-relaxed">At BridgeFunds, we offer tailored solutions for businesses looking to grow and secure their financial future. Our Business Account is designed with flexibility, growth opportunities, and security at its core. Here’s why opening a business account with BridgeFunds is the right choice:
Become an Ambassador: Refer up to 20 individuals and earn an Ambassador Badge, elevating your status within our community.

Bonus for Long-Term Investors: Invest and top up for 3 consecutive months without withdrawals or reinvestment to receive 10% of your invested capital as a special reward.</p>
              <Button>Create an Account</Button>
            </div>
            <ul className="space-y-3">
              {benefits.map(([icon, name, text]) => (
                <li key={name} className="flex items-start gap-3 rounded-xl border border-forest/10 bg-white p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest font-bold text-white" aria-hidden="true">{icon}</span>
                  <div>
                    <h3 className="text-base text-forest">{name}</h3>
                    <p className="mt-1 text-sm leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className={`${wrap} divide-y divide-forest/15 pb-10`}>
          {rows.map(({ title, description, image, alt, action }) => (
            <section key={title} className="mx-auto grid max-w-3xl items-start gap-5 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] md:gap-10 md:py-12">
              <div>
                <h2 className="text-2xl text-forest md:text-3xl">{title}</h2>
                <p className="mt-3 leading-relaxed">{description}</p>
                {action && <div className="mt-5"><Button to={action.to}>{action.label}</Button></div>}
              </div>
              <img src={`${images}${image}`} alt={alt} loading="lazy"
                className="aspect-[3/2] w-full rounded-lg object-cover" />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
