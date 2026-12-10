import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PublicImage from './PublicImage'

const slides = [
  ['hero-team.jpg', 'Unlock Global Markets. Trade with Power', 'BridgeFunds provides access to Forex, Commodities, Indices, Shares, and Cryptocurrency CFDs. Experience a nimble and powerful trading platform, designed for your global ambition'],
  ['hero-currencies.jpg', 'Diversify Your Portfolio. Explore Multiple Assets', 'From Forex to Crypto CFDs, BridgeFunds offers a comprehensive suite of trading options. Seize opportunities across global markets with our powerful platform.'],
  ['hero-city.jpg', 'Crypto CFDs & Beyond. Trade the Future, Today', 'BridgeFunds delivers a modern trading experience, featuring Cryptocurrency CFDs alongside Forex, Commodities, and more. Access powerful tools and global markets.'],
]

export default function Slider() {
  const [current, setCurrent] = useState(0)

  // Move to the next slide every 5 seconds; restarts after a manual choice.
  useEffect(() => {
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 5000)
    return () => clearTimeout(timer)
  }, [current])

  return (
    <section className="relative overflow-hidden bg-forest text-white md:h-[640px]">
      {slides.map(([image], n) => (
        <PublicImage key={image} src={`${import.meta.env.BASE_URL}images/${image}`} decorative
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${n === 0 ? 'opacity-100' : 'hidden opacity-0 md:block'} ${n === current ? 'md:opacity-100' : 'md:opacity-0'}`} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/85 to-forest-dark/20" />
      <div className="relative mx-auto flex min-h-96 max-w-[1180px] flex-col justify-center px-5 py-12 md:h-full">
        <div className="md:hidden">
          <h1 className="max-w-2xl text-4xl leading-tight">{slides[0][1]}</h1>
          <p className="mt-5 max-w-xl">{slides[0][2]}</p>
        </div>
        <div key={current} className="hidden md:block">
          <h1 className="max-w-2xl text-6xl leading-tight">{slides[current][1]}</h1>
          <p className="mt-5 max-w-xl">{slides[current][2]}</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/register" className="rounded-full bg-gold px-10 py-3 font-bold text-ink transition hover:bg-white hover:text-ink">Register</Link>
          <Link to="/login" className="rounded-full border-2 border-white px-10 py-3 font-bold text-white transition hover:bg-white hover:text-ink">Login</Link>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 gap-3 md:flex">
        {slides.map(([image], n) => (
          <button key={image} onClick={() => setCurrent(n)} aria-label={`Slide ${n + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${n === current ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'}`} />
        ))}
      </div>
    </section>
  )
}
