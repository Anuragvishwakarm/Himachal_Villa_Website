'use client'

export default function About() {
  return (
    <section className="py-28 bg-snow-warm" id="about">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* IMAGE STACK */}
          <div className="relative reveal">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
              alt="Himachal Pradesh hills"
              className="w-full aspect-[4/5] object-cover"
              style={{ filter:'brightness(0.88)' }}
            />
            {/* Floating detail card */}
            <div
              className="absolute -bottom-8 -right-6 md:-right-10 p-6 w-56"
              style={{ background:'var(--pine)', border:'1px solid rgba(201,168,76,0.25)' }}
            >
              <div className="eyebrow mb-3" style={{ color:'var(--gold)', fontSize:'0.6rem' }}>Allied Arcon</div>
              <p className="font-display text-base leading-snug" style={{ color:'var(--cream)' }}>
                Ar. Vishesh Tiwari
              </p>
              <p className="font-body text-xs mt-1" style={{ color:'rgba(201,216,216,0.65)' }}>
                Lead Architect & Designer
              </p>
              <div className="mt-4 pt-4" style={{ borderTop:'1px solid rgba(201,168,76,0.2)' }}>
                <div className="font-body text-xs" style={{ color:'rgba(201,216,216,0.65)' }}>Proposal Date</div>
                <div className="font-display text-sm mt-1" style={{ color:'var(--gold)' }}>22 · 11 · 2025</div>
              </div>
            </div>

            {/* Badge */}
            <div
              className="absolute top-6 -left-4 px-5 py-4 text-center"
              style={{ background:'var(--gold)' }}
            >
              <div className="font-display text-xs font-bold" style={{ color:'#0d1f0d', lineHeight:1.5 }}>
                RERA<br />COMPLIANT<br />PROJECT
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="reveal">
            <div className="eyebrow mb-4" style={{ color:'var(--cedar)', display:'flex', alignItems:'center', gap:'12px' }}>
              <span style={{ width:28, height:1, background:'var(--cedar)', display:'inline-block' }} />
              Proposed Weekend Cottages
            </div>
            <h2 className="section-title text-4xl md:text-5xl mb-6" style={{ color:'var(--pine)' }}>
              Where Pine Forests<br />
              <em style={{ color:'var(--cedar)' }}>Meet Modern Comfort</em>
            </h2>

            <p className="font-body leading-relaxed mb-4" style={{ color:'#4a3f38', fontSize:'0.95rem' }}>
              Set in the serene village of Fatehpur Sadhori in Himachal Pradesh, this exclusive
              development offers six individually plotted weekend cottages. Each cottage is designed
              with the Himalayan landscape in mind — angled rooflines, large decks, and panoramic views
              built into every room.
            </p>
            <p className="font-display italic leading-relaxed mb-8" style={{ color:'var(--cedar)', fontSize:'1.08rem' }}>
              "A home that breathes the mountains — and lets you breathe too."
            </p>

            {/* Specs grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { label:'Cottage Area',    value:'74 sqmt' },
                { label:'Reception Block', value:'41 sqmt' },
                { label:'Club / Party Hall', value:'62 sqmt' },
                { label:'Terrace Deck',    value:'40 sqmt' },
                { label:'First Floor',     value:'1 BR + SQ' },
                { label:'Common Pool',     value:'Heated, Shared' },
              ].map(s => (
                <div key={s.label} className="flex flex-col p-4" style={{ background:'rgba(201,168,76,0.06)', borderLeft:'2px solid var(--gold)' }}>
                  <span className="eyebrow text-[0.58rem] mb-1" style={{ color:'var(--cedar)' }}>{s.label}</span>
                  <span className="font-display text-lg" style={{ color:'var(--pine)' }}>{s.value}</span>
                </div>
              ))}
            </div>

            <a
              href="#floorplan"
              className="inline-flex items-center gap-3 font-display text-sm tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:scale-[1.03]"
              style={{ background:'var(--pine)', color:'var(--gold)' }}
            >
              See Floor Plan
              <svg width="18" height="10" fill="none" viewBox="0 0 18 10">
                <path d="M1 5h16M12 1l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
