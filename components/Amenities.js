'use client'

const amenities = [
  { icon:'🏊', title:'Heated Swimming Pool',     desc:'Year-round temperature-controlled common pool — ideal even during Himachal winters.' },
  { icon:'🥂', title:'Club & Party Hall',         desc:'62 sqmt clubhouse with scope for multilevel kitchen, lounge, and restaurant.' },
  { icon:'🌅', title:'Terrace Deck',              desc:'Rooftop deck above party hall — 40 sqmt of open sky and valley views.' },
  { icon:'🛎️', title:'Reception & Concierge',   desc:'41 sqmt dedicated reception block with female/male toilets and staff pantry.' },
  { icon:'🌲', title:'Forest Surroundings',       desc:'Located within natural Himachal deodar and pine forests with walking trails.' },
  { icon:'🏡', title:'Servant Quarter',           desc:'Each villa includes an attached servant quarter for staff or extended family.' },
  { icon:'⚡', title:'Solar Power + Backup',      desc:'Eco-friendly solar panels with generator backup for uninterrupted power.' },
  { icon:'🔒', title:'Secured Community',         desc:'Gated development with 24/7 security, CCTV and controlled entry.' },
  { icon:'🚗', title:'Ample Parking',             desc:'Dedicated parking space for 2 vehicles per cottage within the plot.' },
  { icon:'🍽️', title:'Restaurant (Planned)',     desc:'Multilevel kitchen and restaurant within the club to serve residents and guests.' },
  { icon:'🏋️', title:'Fitness Area (Planned)',   desc:'Common fitness zone planned as part of Phase 2 amenities development.' },
  { icon:'🌸', title:'Landscaped Gardens',        desc:'Curated hill-native landscaping between plots maintaining the natural character.' },
]

export default function Amenities() {
  return (
    <section id="amenities" className="py-28 bg-snow-warm">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        <div className="text-center mb-16 reveal">
          <div className="eyebrow mb-4 flex items-center justify-center gap-3" style={{ color:'var(--cedar)' }}>
            <span style={{ width:24, height:1, background:'var(--cedar)', display:'inline-block' }} />
            Amenities
            <span style={{ width:24, height:1, background:'var(--cedar)', display:'inline-block' }} />
          </div>
          <h2 className="section-title text-4xl md:text-5xl" style={{ color:'var(--pine)' }}>
            Life in the Hills,<br /><em style={{ color:'var(--cedar)' }}>Fully Appointed</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px reveal"
          style={{ background:'rgba(139,99,68,0.15)', border:'1px solid rgba(139,99,68,0.15)' }}>
          {amenities.map((a, i) => (
            <div
              key={a.title}
              className="amenity-card p-7 flex flex-col gap-4 transition-colors duration-300"
              style={{ background:'#f8f6f2' }}
              onMouseEnter={e => (e.currentTarget.style.background='white')}
              onMouseLeave={e => (e.currentTarget.style.background='#f8f6f2')}
            >
              <div className="amenity-icon text-3xl">{a.icon}</div>
              <div>
                <div className="font-display text-base mb-2" style={{ color:'var(--pine)' }}>{a.title}</div>
                <p className="font-body text-xs leading-relaxed" style={{ color:'#6b5c50' }}>{a.desc}</p>
              </div>
              {a.title.includes('Planned') && (
                <span className="inline-block self-start px-2 py-1 font-body text-[0.58rem] tracking-widest uppercase"
                  style={{ background:'rgba(201,168,76,0.12)', color:'var(--cedar)', border:'1px solid rgba(201,168,76,0.3)' }}>
                  Planned
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Pool highlight */}
        <div
          className="mt-12 reveal grid md:grid-cols-2 overflow-hidden"
          style={{ border:'1px solid rgba(26,46,26,0.2)' }}
        >
          <div className="relative" style={{ minHeight:280 }}>
            <img
              src="https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=800&q=80"
              alt="Heated swimming pool"
              className="w-full h-full object-cover"
              style={{ filter:'brightness(0.75)' }}
            />
            <div className="absolute inset-0" style={{ background:'linear-gradient(135deg, rgba(13,31,13,0.6) 0%, transparent 70%)' }} />
            <div className="absolute top-6 left-6">
              <span className="eyebrow text-[0.58rem]" style={{ color:'var(--gold)' }}>Common Amenity</span>
              <div className="font-display text-2xl mt-2" style={{ color:'var(--cream)' }}>Heated<br />Swimming Pool</div>
            </div>
          </div>
          <div className="p-10 flex flex-col justify-center" style={{ background:'var(--pine)' }}>
            <div className="font-display text-xl mb-4" style={{ color:'var(--cream)' }}>
              Swim year-round at altitude
            </div>
            <p className="font-body text-sm leading-relaxed mb-6" style={{ color:'rgba(201,216,216,0.7)' }}>
              Unlike most hill developments, Sadhori Heights features a <strong style={{color:'var(--cream)'}}>temperature-controlled
              common heated pool</strong> — usable even during Himachal's cold months. Shared across all
              6 cottage owners with a poolside seating area and changing facilities.
            </p>
            <ul className="flex flex-col gap-3">
              {['Heated & temperature-controlled', 'Changing rooms & showers planned', 'Shared exclusively among 6 owners', 'Mountain-view poolside deck'].map(f => (
                <li key={f} className="flex items-center gap-3 font-body text-xs" style={{ color:'rgba(201,216,216,0.7)' }}>
                  <span style={{ color:'var(--gold)' }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
