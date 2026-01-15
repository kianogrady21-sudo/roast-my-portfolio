'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

export default function Home() {
  const [portfolio, setPortfolio] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [roastedCount, setRoastedCount] = useState(9847)

  useEffect(() => {
    const interval = setInterval(() => setRoastedCount(prev => prev + Math.floor(Math.random() * 2)), 9000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (result && result.overallScore >= 80) confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#eab308', '#facc15', '#fde047'] })
  }, [result])

  const handleSubmit = async () => {
    if (!portfolio.trim() || isLoading) return
    setIsLoading(true); setError(null); setResult(null)
    try {
      const response = await fetch('/api/roast', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ portfolio }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      setResult(data)
    } catch (err: any) { setError(err.message) } finally { setIsLoading(false) }
  }

  const getScoreColor = (s: number) => s >= 80 ? 'text-yellow-400' : s >= 60 ? 'text-green-400' : s >= 40 ? 'text-orange-400' : 'text-red-400'
  const getEmoji = (s: number) => s >= 80 ? '💰' : s >= 60 ? '📈' : s >= 40 ? '😬' : '📉'

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-yellow-500/10 via-yellow-600/5 to-transparent blur-3xl" />
      </div>

      <section className="relative z-10 px-4 pt-20 pb-16 md:pt-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-[#171717]/80 border border-[#262626]">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute h-full w-full rounded-full bg-yellow-500 opacity-75"></span><span className="relative rounded-full h-2 w-2 bg-yellow-500"></span></span>
            <span className="text-sm text-[#a3a3a3]"><span className="font-semibold text-white">{roastedCount.toLocaleString()}</span> portfolios roasted</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl lg:text-8xl font-black mb-6">
            <span className="block">Your Portfolio</span>
            <span className="block bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent" style={{ filter: 'drop-shadow(0 0 20px rgba(234,179,8,0.5))' }}>Gets Roasted</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl text-[#737373] max-w-2xl mx-auto mb-12">
            List your holdings and find out if you're a genius or gambling addict. Brutally honest AI analysis.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-2xl mx-auto">
            <div className="bg-[#171717]/80 border border-[#262626] rounded-2xl p-4 focus-within:border-yellow-500 transition-colors">
              <textarea value={portfolio} onChange={(e) => setPortfolio(e.target.value)} placeholder="List your holdings, e.g.:&#10;40% AAPL&#10;25% MSFT&#10;15% VOO&#10;10% BTC&#10;10% Cash" className="w-full bg-transparent text-white p-2 outline-none resize-none placeholder:text-[#525252] min-h-[180px] font-mono text-sm" disabled={isLoading} />
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-[#525252]">List stocks, ETFs, crypto, etc.</span>
                <button onClick={handleSubmit} disabled={!portfolio.trim() || isLoading} className="px-8 py-3 rounded-xl font-bold bg-gradient-to-r from-yellow-500 to-yellow-600 disabled:opacity-50 flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-yellow-500/25 text-black">
                  {isLoading ? <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full" />Analyzing...</> : <>💰 Roast My Portfolio</>}
                </button>
              </div>
            </div>
            <p className="text-[#525252] text-xs mt-2">⚠️ Not financial advice. For entertainment only.</p>
          </motion.div>

          <AnimatePresence>{error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 p-4 bg-red-950/50 border border-red-800 rounded-lg text-red-400 max-w-2xl mx-auto">{error}</motion.div>}</AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {result && (
          <motion.section initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 px-4 pb-24">
            <div className="max-w-4xl mx-auto space-y-6">
              <motion.div className="bg-[#171717] border border-[#262626] rounded-2xl p-8" style={{ boxShadow: '0 0 40px rgba(234,179,8,0.2)' }}>
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="relative">
                    <svg className="w-40 h-40 -rotate-90"><circle cx="80" cy="80" r="70" stroke="#262626" strokeWidth="12" fill="none" /><motion.circle cx="80" cy="80" r="70" stroke={result.overallScore >= 60 ? '#eab308' : '#f97316'} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={440} initial={{ strokeDashoffset: 440 }} animate={{ strokeDashoffset: 440 - (440 * result.overallScore / 100) }} transition={{ duration: 1.5 }} /></svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl">{getEmoji(result.overallScore)}</span>
                      <span className={`text-4xl font-black ${getScoreColor(result.overallScore)}`}>{result.overallScore}</span>
                      <span className="text-[#525252] text-sm">/ 100</span>
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-bold mb-4">{result.verdict}</h3>
                    <p className="text-xl text-[#a3a3a3]">{result.roast}</p>
                  </div>
                </div>
              </motion.div>

              {result.categories?.map((cat: any, i: number) => (
                <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-[#171717] border border-[#262626] rounded-xl p-5">
                  <div className="flex justify-between mb-2"><span className="font-bold">{cat.name}</span><span className={getScoreColor(cat.score)}>{cat.score}/100</span></div>
                  <div className="h-2 bg-[#262626] rounded-full overflow-hidden mb-3"><motion.div className="h-full bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${cat.score}%` }} /></div>
                  <p className="text-[#737373] text-sm">{cat.feedback}</p>
                </motion.div>
              ))}

              <button onClick={() => { const t = encodeURIComponent(`My investment portfolio scored ${result.overallScore}/100 💀\n\n"${result.verdict}"\n\nGet roasted:`); window.open(`https://twitter.com/intent/tweet?text=${t}&url=${encodeURIComponent(window.location.href)}`, '_blank') }} className="w-full py-3 bg-[#1DA1F2] rounded-xl font-medium">Share on Twitter</button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="relative z-10 px-4 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-12"><span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">$9</span> for Unlimited Analysis</h2>
        <div className="bg-[#171717] border border-yellow-500/30 rounded-2xl p-8 max-w-md mx-auto" style={{ boxShadow: '0 0 40px rgba(234,179,8,0.15)' }}>
          <ul className="space-y-3 mb-6 text-left">
            <li className="flex items-center gap-3"><span className="text-yellow-500">✓</span> Unlimited portfolio roasts</li>
            <li className="flex items-center gap-3"><span className="text-yellow-500">✓</span> Risk analysis breakdown</li>
            <li className="flex items-center gap-3"><span className="text-yellow-500">✓</span> Diversification tips</li>
            <li className="flex items-center gap-3"><span className="text-yellow-500">✓</span> One-time payment</li>
          </ul>
          <button className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl font-bold text-lg text-black">Get Pro - $9</button>
        </div>
        <p className="text-[#525252] text-xs mt-4">Not financial advice. For entertainment purposes only.</p>
      </section>

      <footer className="relative z-10 border-t border-[#262626] px-4 py-8 text-center text-[#525252] text-sm">© {new Date().getFullYear()} Roast My Portfolio. Not financial advice.</footer>
    </main>
  )
}
