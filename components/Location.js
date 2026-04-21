'use client'

const nearby = [
  { place:'Shimla City',           dist:'~85 km',  time:'~2 hrs' },
  { place:'Chandigarh',            dist:'~110 km', time:'~2.5 hrs' },
  { place:'Delhi (via Chandigarh)',dist:'~385 km', time:'~6-7 hrs' },
  { place:'Kasauli',               dist:'~50 km',  time:'~1.5 hrs' },
  { place:'Bilaspur',              dist:'~40 km',  time:'~1 hr' },
  { place:'Nearest Market Town',   dist:'~8 km',   time:'~20 min' },
  { place:'Nearest Hospital',      dist:'~15 km',  time:'~30 min' },
  { place:'Shimla Airport',        dist:'~90 km',  time:'~2 hrs' },
]

export default function Location() {
  return (
    <section id="location" className="py-28" style={{ background:'#f0ebe2' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="reveal">
            <div className="eyebrow mb-4 flex items-center gap-3" style={{ color:'var(--cedar)' }}>
              <span style={{ width:24, height:1, background:'var(--cedar)', display:'inline-block' }} />
              Location
            </div>
            <h2 className="section-title text-4xl md:text-5xl" style={{ color:'var(--pine)' }}>
              Fatehpur Sadhori<br /><em style={{ color:'var(--cedar)' }}>Himachal Pradesh</em>
            </h2>
          </div>
          <div className="reveal">
            <p className="font-body text-sm max-w-sm leading-relaxed" style={{ color:'#6b5c50' }}>
              Nestled in the Himalayan foothills of Himachal Pradesh, connected yet blissfully
              removed from urban chaos.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Map placeholder */}
          <div className="reveal">
            <div
              className="relative overflow-hidden"
              style={{ height:420, background:'#1a2e1a', border:'1px solid rgba(201,168,76,0.2)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="Himachal Pradesh landscape"
                className="w-full h-full object-cover"
                style={{ filter:'brightness(0.55) sepia(0.3)' }}
              />
              <div className="absolute inset-0" style={{ background:'linear-gradient(135deg, rgba(26,46,26,0.7) 0%, transparent 60%)' }} />

              {/* Pin */}
              <div className="absolute" style={{ top:'44%', left:'52%', transform:'translate(-50%,-50%)' }}>
                <div className="relative">
                  <div
                    className="w-5 h-5 rounded-t-full rounded-bl-full"
                    style={{ background:'var(--gold)', transform:'rotate(-45deg)', border:'2px solid #0d1f0d' }}
                  />
                  <div
                    className="absolute -inset-3 rounded-full animate-ping"
                    style={{ background:'rgba(201,168,76,0.3)', animationDuration:'2s' }}
                  />
                </div>
              </div>

              {/* Label */}
              <div className="absolute top-6 left-6">
                <div className="font-display text-lg" style={{ color:'var(--cream)' }}>Fatehpur Sadhori</div>
                <div className="font-body text-xs mt-1" style={{ color:'rgba(201,216,216,0.65)' }}>Himachal Pradesh</div>
              </div>

              {/* Embed CTA */}
              <div className="absolute bottom-0 left-0 right-0 p-5 flex justify-between items-center"
                style={{ background:'rgba(13,31,13,0.85)', backdropFilter:'blur(10px)' }}>
                <span className="font-body text-xs" style={{ color:'rgba(201,216,216,0.7)' }}>
                  Altitude ≈ 2,150m above sea level
                </span>
                <a
                  href="https://maps.google.com/?q=Fatehpur+Sadhori+Himachal+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs tracking-widest uppercase px-4 py-2 border transition-colors duration-300"
                  style={{ borderColor:'var(--gold)', color:'var(--gold)' }}
                  onMouseEnter={e => { e.currentTarget.style.background='var(--gold)'; e.currentTarget.style.color='#0d1f0d'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--gold)'; }}
                >
                  Open in Maps ↗
                </a>
              </div>
            </div>

            {/* Climate note */}
            <div
              className="mt-4 p-5 flex gap-4"
              style={{ background:'rgba(26,46,26,0.06)', border:'1px solid rgba(26,46,26,0.15)' }}
            >
              <span style={{ fontSize:'1.3rem' }}>🌡️</span>
              <div>
                <div className="font-display text-sm mb-1" style={{ color:'var(--pine)' }}>Mountain Climate</div>
                <p className="font-body text-xs leading-relaxed" style={{ color:'#6b5c50' }}>
                  Summers pleasant (18–25°C) · Winters 0–10°C with occasional snowfall ·
                  Monsoon July–September. Heated pool makes the site year-round habitable.
                </p>
              </div>
            </div>
          </div>

          {/* Distance table */}
          <div className="reveal">
            <div className="eyebrow mb-5" style={{ color:'var(--cedar)', fontSize:'0.6rem' }}>
              Distances & Drive Times
            </div>
            <div className="flex flex-col" style={{ border:'1px solid rgba(139,99,68,0.15)' }}>
              {nearby.map((n, i) => (
                <div
                  key={n.place}
                  className="flex justify-between items-center px-5 py-4"
                  style={{
                    borderBottom: i < nearby.length-1 ? '1px solid rgba(139,99,68,0.1)' : 'none',
                    background: i % 2 === 0 ? 'white' : '#f8f6f2',
                  }}
                >
                  <span className="font-body text-sm" style={{ color:'var(--stone)' }}>{n.place}</span>
                  <div className="flex items-center gap-4 text-right">
                    <span className="font-body text-xs" style={{ color:'#7a6050' }}>{n.dist}</span>
                    <span className="font-display text-sm" style={{ color:'var(--cedar)' }}>{n.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Connectivity */}
            <div className="mt-8">
              <div className="eyebrow mb-5" style={{ color:'var(--cedar)', fontSize:'0.6rem' }}>
                Connectivity
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon:'🛣️', label:'NH Connection', val:'Well-linked state highway' },
                  { icon:'🚌', label:'HRTC Buses',   val:'Regular service nearby' },
                  { icon:'✈️', label:'Nearest Airport',val:'Shimla (Jubbarhatti)' },
                  { icon:'🚆', label:'Nearest Rail',  val:'Kalka / Shimla Toy Train' },
                ].map(c => (
                  <div key={c.label} className="p-4" style={{ background:'white', border:'1px solid rgba(139,99,68,0.12)' }}>
                    <div className="text-lg mb-2">{c.icon}</div>
                    <div className="eyebrow text-[0.58rem] mb-1" style={{ color:'var(--cedar)' }}>{c.label}</div>
                    <div className="font-body text-xs" style={{ color:'#4a3f38' }}>{c.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
