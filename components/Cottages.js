'use client'
import { useState } from 'react'

const plots = [
  { id:'01', area: 141, status:'Available', img:'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80', price:'₹2.40 Cr', tag:'Best View', highlight:true },
  { id:'02', area: 138, status:'Available', img:'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&q=80', price:'₹2.40 Cr', tag:'' },
  { id:'03', area: 129, status:'Available', img:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80', price:'₹2.40 Cr', tag:'' },
  { id:'04', area: 150, status:'Available', img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', price:'₹2.55 Cr', tag:'Largest Plot', highlight:true },
  { id:'05', area: 116, status:'Available', img:'https://images.unsplash.com/photo-1517803748284-1e7b0b9e7ad5?w=600&q=80', price:'₹2.40 Cr', tag:'' },
  { id:'06', area: 128, status:'Available', img:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80', price:'₹2.40 Cr', tag:'' },
]

const features = [
  '2 BHK Ground Floor (74 sqmt)',
  '1 Large BR on First Floor',
  'Attached Servant Quarter',
  'Private Front Deck (11\'7" × 4\'3")',
  'Mountain-facing Living/Dining',
  'Separate Male/Female Toilets',
]

export default function Cottages({ onSchedule }) {
  const [active, setActive] = useState(null)

  return (
    <section id="cottages" className="py-28" style={{ background:'#f0ebe2' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="reveal">
            <div className="eyebrow mb-4 flex items-center gap-3" style={{ color:'var(--cedar)' }}>
              <span style={{ width:24, height:1, background:'var(--cedar)', display:'inline-block' }} />
              The Collection
            </div>
            <h2 className="section-title text-4xl md:text-5xl" style={{ color:'var(--pine)' }}>
              Six Exclusive<br /><em style={{ color:'var(--cedar)' }}>Mountain Plots</em>
            </h2>
          </div>
          <div className="reveal flex flex-col gap-1">
            <p className="font-body text-sm" style={{ color:'#6b5c50' }}>All 6 plots are currently available</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background:'#4caf50' }} />
              <span className="font-body text-xs tracking-wider" style={{ color:'#4caf50' }}>Open for Booking</span>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {plots.map((p, i) => (
            <div
              key={p.id}
              className="plot-card overflow-hidden reveal cursor-pointer"
              style={{
                background:'white',
                border: active === p.id ? '1px solid var(--gold)' : '1px solid rgba(139,99,68,0.12)',
                animationDelay: `${i * 0.1}s`,
              }}
              onClick={() => setActive(active === p.id ? null : p.id)}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height:220 }}>
                <img
                  src={p.img}
                  alt={`Plot ${p.id}`}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  style={{ filter:'brightness(0.82)' }}
                />
                {/* Overlay */}
                <div className="absolute inset-0" style={{ background:'linear-gradient(to top, rgba(26,46,26,0.7) 0%, transparent 60%)' }} />
                {p.tag && (
                  <div className="absolute top-4 left-4 px-3 py-1 font-body text-xs tracking-widest uppercase" style={{ background:'var(--gold)', color:'#0d1f0d' }}>
                    {p.tag}
                  </div>
                )}
                <div className="absolute top-4 right-4 px-3 py-1 font-body text-xs tracking-widest uppercase" style={{ background:'rgba(13,31,13,0.8)', color:'rgba(201,216,216,0.9)', border:'1px solid rgba(201,168,76,0.3)' }}>
                  Available
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="font-display text-3xl font-bold" style={{ color:'var(--gold)' }}>0{p.id.slice(-1)}</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="eyebrow text-[0.6rem] mb-1" style={{ color:'var(--cedar)' }}>Plot {p.id}</div>
                    <div className="font-display text-2xl" style={{ color:'var(--pine)' }}>{p.area} sqmt</div>
                    <div className="font-body text-xs mt-1" style={{ color:'#7a6050' }}>≈ {Math.round(p.area * 10.764)} sq.ft</div>
                  </div>
                  <div className="text-right">
                    <div className="eyebrow text-[0.58rem] mb-1" style={{ color:'var(--cedar)' }}>Starting</div>
                    <div className="font-display text-xl" style={{ color:'var(--pine)' }}>{p.price}</div>
                  </div>
                </div>

                {/* Expand */}
                {active === p.id && (
                  <div className="mt-4 pt-4" style={{ borderTop:'1px solid rgba(139,99,68,0.15)' }}>
                    <div className="eyebrow text-[0.58rem] mb-3" style={{ color:'var(--cedar)' }}>Included in this cottage</div>
                    <ul className="grid grid-cols-1 gap-2">
                      {features.map(f => (
                        <li key={f} className="flex items-center gap-2 font-body text-xs" style={{ color:'#4a3f38' }}>
                          <span style={{ color:'var(--gold)', fontSize:'0.8rem' }}>✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={e => { e.stopPropagation(); onSchedule(); }}
                      className="mt-5 w-full py-3 font-display text-xs tracking-widest uppercase transition-all duration-300"
                      style={{ background:'var(--pine)', color:'var(--gold)', border:'none' }}
                      onMouseEnter={e => (e.currentTarget.style.background='var(--forest)')}
                      onMouseLeave={e => (e.currentTarget.style.background='var(--pine)')}
                    >
                      Book Site Visit for Plot {p.id}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop:'1px solid rgba(139,99,68,0.15)' }}>
                  <span className="font-body text-xs" style={{ color:'var(--cedar)' }}>
                    {active === p.id ? '↑ Close details' : '↓ View details'}
                  </span>
                  <span className="font-body text-xs" style={{ color:'#7a6050' }}>
                    G+1 · 2BHK+1BR
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 reveal"
          style={{ background:'var(--pine)', border:'1px solid rgba(201,168,76,0.2)' }}
        >
          <div>
            <div className="font-display text-xl md:text-2xl mb-2" style={{ color:'var(--cream)' }}>
              Interested in multiple plots?
            </div>
            <p className="font-body text-sm" style={{ color:'rgba(201,216,216,0.7)' }}>
              Special pricing available for buyers booking 2 or more cottages. Call us for a private consultation.
            </p>
          </div>
          <button
            onClick={onSchedule}
            className="whitespace-nowrap font-display text-sm tracking-[0.18em] uppercase px-10 py-4 transition-all duration-300 hover:brightness-110"
            style={{ background:'var(--gold)', color:'#0d1f0d', border:'none', flexShrink:0 }}
          >
            Schedule a Visit
          </button>
        </div>
      </div>
    </section>
  )
}
