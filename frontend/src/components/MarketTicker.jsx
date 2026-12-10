import { useEffect, useState } from 'react'
import { api } from '../data/api'

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 6,
})
const sample = [
  { coin: 'BTC', price: 47000, change: 0.2 },
  { coin: 'ETH', price: 1400, change: -1.8 },
  { coin: 'USDT', price: 1, change: 0 },
  { coin: 'USDC', price: 1, change: 0 },
  { coin: 'XRP', price: 0.78, change: -0.5 },
  { coin: 'SOL', price: 59, change: -0.3 },
  { coin: 'DOGE', price: 0.1, change: 0.4 },
]

export default function MarketTicker({ title }) {
  const [liveQuotes, setLiveQuotes] = useState([])
  const quotes = liveQuotes.length ? liveQuotes : sample

  useEffect(() => {
    let active = true
    async function refresh() {
      try {
        const { quotes } = await api('/dashboard/market/')
        if (active) setLiveQuotes(quotes ?? [])
      } catch {
        if (active) setLiveQuotes([])
      }
    }
    refresh()
    const timer = window.setInterval(refresh, 60_000)
    return () => { active = false; window.clearInterval(timer) }
  }, [])

  return <aside aria-label={title} className="border-t border-forest/15 bg-white pb-18 text-sm text-forest md:fixed md:inset-x-0 md:bottom-0 md:z-20 md:flex md:h-12 md:items-center md:overflow-hidden md:pb-0">
    <span className="block border-b border-forest/15 bg-sage px-4 py-2 font-semibold md:shrink-0 md:border-r md:border-b-0 md:px-3">
      {liveQuotes.length ? 'Kraken' : 'Sample prices'}
    </span>
    <div tabIndex={0} className="min-w-0 md:flex-1 md:overflow-hidden md:hover:overflow-x-auto md:focus:overflow-x-auto md:motion-reduce:overflow-x-auto">
      <div className="market-ticker-track md:flex md:w-max">
        {[false, true].map(duplicate => <ul aria-hidden={duplicate || undefined} key={String(duplicate)} className={`${duplicate ? 'hidden' : 'grid'} md:flex md:shrink-0 md:items-center`}>
          {quotes.map(({ coin, price, change }) => (
            <li key={coin} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-forest/10 px-4 py-2 md:flex-nowrap md:gap-2 md:whitespace-nowrap md:border-r md:border-b-0 md:px-5">
              <strong>{coin}</strong><span>{dollars.format(price)}</span>
              <span className={change < 0 ? 'text-red-700' : 'text-emerald-700'}>{change >= 0 ? '+' : ''}{change.toFixed(2)}%</span>
            </li>
          ))}
        </ul>)}
      </div>
    </div>
  </aside>
}
