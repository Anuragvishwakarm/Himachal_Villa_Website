'use client'
export default function Hero({ onSchedule }) {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="hero-bg" />

      {/* Overlay texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'url("data:image/svg+xml,%3Csvg width=\'300\' height=\'300\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'300\' height=\'300\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")', opacity: 0.4 }}
      />

      <div className="relative z-10 px-8 md:px-20 lg:px-28 max-w-7xl">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8">
          <span className="h-px w-10" style={{ background:'var(--gold)' }} />
          <span className="eyebrow" style={{ color:'var(--gold)', letterSpacing:'0.4em' }}>
            Fatehpur Sadhori · Himachal Pradesh
          </span>
        </div>

        {/* Title */}
        <h1 className="section-title text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6" style={{ color:'var(--cream)', maxWidth:'820px' }}>
          Your Private<br />
          <em style={{ color:'var(--gold-lt)', fontStyle:'italic' }}>Mountain Retreat</em><br />
          Awaits
        </h1>

        <p className="font-body mb-10 leading-relaxed" style={{ color:'rgba(201,216,216,0.82)', fontSize:'1.05rem', maxWidth:'480px' }}>
          Exclusive weekend cottages at 2,150m in the Himalayan foothills — designed for those who crave
          silence, pine forests, and sky-wide horizons.
        </p>

        {/* Badges */}
        <div className="flex flex-wrap gap-4 mb-12">
          {[
            { icon:'🏔️', text:'Himachal Pradesh' },
            { icon:'🌲', text:'6 Private Plots' },
            { icon:'🏊', text:'Heated Pool' },
            { icon:'₹', text:'From ₹2.40 Cr' },
          ].map(b => (
            <div
              key={b.text}
              className="flex items-center gap-2 px-4 py-2 border font-body text-sm"
              style={{ borderColor:'rgba(201,168,76,0.3)', color:'rgba(201,216,216,0.85)', background:'rgba(13,31,13,0.4)', backdropFilter:'blur(10px)' }}
            >
              <span>{b.icon}</span>
              <span className="tracking-wide">{b.text}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 items-center">

          {/* Primary — Schedule Visit */}
          <button
            onClick={onSchedule}
            className="font-display text-sm tracking-[0.18em] uppercase px-10 py-4 transition-all duration-300 hover:scale-[1.03] hover:brightness-110"
            style={{ background:'var(--gold)', color:'#0d1f0d', border:'none' }}
          >
            Schedule Site Visit
          </button>

          {/* Secondary — 360° Virtual Tour */}
          <a
            href="/virtual-tour"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-sm tracking-[0.15em] uppercase px-8 py-4 flex items-center gap-3 transition-all duration-300 hover:scale-[1.03] group"
            style={{
              background: 'transparent',
              color: 'var(--gold)',
              border: '1px solid rgba(201,168,76,0.6)',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(201,168,76,0.12)'
              e.currentTarget.style.borderColor = 'var(--gold)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(201,168,76,0.6)'
            }}
          >
            {/* VR icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"/>
              <path d="M11.5 3a17 17 0 0 0 0 18"/>
              <path d="M12.5 3a17 17 0 0 1 0 18"/>
              <path d="M3 12h18"/>
            </svg>
            360° Virtual Tour
          </a>

          {/* Ghost — Floor Plan */}
          <a
            href="#floorplan"
            className="font-body text-sm tracking-widest uppercase flex items-center gap-3 transition-colors duration-300"
            style={{ color:'rgba(201,216,216,0.75)' }}
            onMouseEnter={e => (e.currentTarget.style.color='var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color='rgba(201,216,216,0.75)')}
          >
            Floor Plan
            <svg width="18" height="10" fill="none" viewBox="0 0 18 10">
              <path d="M1 5h16M12 1l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Virtual Tour hint pill */}
        <div className="mt-6 flex items-center gap-3">
          <div
            className="flex items-center gap-2 px-3 py-1.5 font-body text-xs"
            style={{
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.2)',
              color: 'rgba(201,216,216,0.6)',
            }}
          >
            <span style={{ color:'var(--gold)', fontSize:'0.8rem' }}>🎮</span>
            Drag to look around · Click arrows to walk room to room · Like a real game
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="eyebrow" style={{ color:'rgba(201,168,76,0.6)', fontSize:'0.55rem' }}>Scroll</span>
        <div
          className="w-px h-14 animate-pulse"
          style={{ background:'linear-gradient(to bottom, transparent, var(--gold))' }}
        />
      </div>
    </section>
  )
}