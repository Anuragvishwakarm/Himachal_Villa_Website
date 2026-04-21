'use client'
import { useState } from 'react'

const cottageRooms = [
  { name:'Bedroom 1',      dims:"10'-6\" × 16'-1½\"", area:'~15.7 sqmt', color:'#d4b8d4', note:'South-facing, mountain view' },
  { name:'Living / Dining',dims:"10'-9\" × 16'-1½\"", area:'~16.1 sqmt', color:'#e8d5c0', note:'Central with garden access' },
  { name:'Bedroom 2',      dims:"10'-6\" × 16'-1½\"", area:'~15.7 sqmt', color:'#d4b8d4', note:'North-facing, valley view' },
  { name:'Kitchen',        dims:"7'-3\" × 5'-0\"",   area:'~3.4 sqmt',  color:'#b8d4d4', note:'Modular kitchen planned' },
  { name:'Lobby',          dims:"4'-9\" × 5'-3\"",   area:'~2.3 sqmt',  color:'#b8d4d4', note:'Entry to all rooms' },
  { name:'Toilet (Lady)',  dims:"7'-10\" × 5'-0\"",  area:'~3.6 sqmt',  color:'#b8d4d4', note:'Attached to Bedroom 1' },
  { name:'Toilet (Gents)', dims:"7'-10\" × 5'-0\"",  area:'~3.6 sqmt',  color:'#b8d4d4', note:'Common' },
  { name:'Deck',           dims:"11'-7\" × 4'-3\"",  area:'~4.7 sqmt',  color:'#9aaca8', note:'South-facing open deck' },
]

const receptionRooms = [
  { name:'Reception Hall', dims:"12'-0\" × 19'-0\"", area:'~21.2 sqmt', color:'#c8c8c8', note:'Main reception area' },
  { name:'Toilet (Female)',dims:"6'-4\" × 4'-2\"",   area:'~2.5 sqmt',  color:'#b8d4d4', note:'' },
  { name:'Toilet (Male)',  dims:"4'-4\" × 8'-6\"",   area:'~3.5 sqmt',  color:'#b8d4d4', note:'' },
  { name:'Pantry',         dims:"6'-4\" × 5'-0\"",   area:'~3.0 sqmt',  color:'#d4c4a0', note:'Staff pantry' },
]

export default function FloorPlan() {
  const [tab, setTab] = useState('cottage')

  const rooms = tab === 'cottage' ? cottageRooms : receptionRooms

  return (
    <section id="floorplan" className="py-28" style={{ background:'#1a2e1a' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="eyebrow mb-4 flex items-center justify-center gap-3" style={{ color:'var(--gold)' }}>
            <span style={{ width:24, height:1, background:'var(--gold)', display:'inline-block' }} />
            Architectural Drawings — Allied Arcon
            <span style={{ width:24, height:1, background:'var(--gold)', display:'inline-block' }} />
          </div>
          <h2 className="section-title text-4xl md:text-5xl mb-4" style={{ color:'var(--cream)' }}>
            Proposal Plan &<br /><em style={{ color:'var(--gold-lt)' }}>Room Dimensions</em>
          </h2>
          <p className="font-body text-sm leading-relaxed max-w-lg mx-auto" style={{ color:'rgba(201,216,216,0.65)' }}>
            Designed by Ar. Vishesh Tiwari · Allied Arcon · Drawing No. R-00 · Dated 22-11-25
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12 reveal">
          {[
            { key:'cottage', label:'Cottage Plan' },
            { key:'reception', label:'Reception Block' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="font-body text-xs tracking-widest uppercase px-8 py-3 border transition-all duration-300"
              style={{
                background: tab === t.key ? 'var(--gold)' : 'transparent',
                color: tab === t.key ? '#0d1f0d' : 'var(--gold)',
                borderColor: 'var(--gold)',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Floor Plan Image */}
          <div className="reveal">
            <div
              className="relative p-2"
              style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(201,168,76,0.2)' }}
            >
              <img
                src="/floorplan.jpeg"
                alt="Fatehpur Sadhori Cottage Floor Plan — Allied Arcon"
                className="w-full floorplan-img"
                style={{ objectFit:'contain', maxHeight:480 }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-center"
                style={{ background:'rgba(13,31,13,0.85)', backdropFilter:'blur(10px)' }}
              >
                <div>
                  <div className="eyebrow text-[0.55rem]" style={{ color:'var(--gold)' }}>Scale: NTS</div>
                  <div className="font-body text-xs mt-1" style={{ color:'rgba(201,216,216,0.7)' }}>
                    Proposed Weekend Cottages · Fatehpur Sadhori, H.P.
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-xs" style={{ color:'var(--gold)' }}>ALLIED ARCON</div>
                  <div className="eyebrow text-[0.5rem] mt-1" style={{ color:'rgba(201,216,216,0.5)' }}>Rev. R-00</div>
                </div>
              </div>
            </div>

            {/* G+1 note */}
            <div
              className="mt-4 p-5 flex gap-4"
              style={{ background:'rgba(201,168,76,0.08)', border:'1px solid rgba(201,168,76,0.2)' }}
            >
              <span style={{ fontSize:'1.3rem', flexShrink:0 }}>🏗️</span>
              <div>
                <div className="font-display text-sm mb-1" style={{ color:'var(--gold)' }}>G+1 Addition (Proposed)</div>
                <p className="font-body text-xs leading-relaxed" style={{ color:'rgba(201,216,216,0.7)' }}>
                  As per latest design brief: each villa will have <strong style={{color:'var(--cream)'}}>1 additional large bedroom</strong> on the first floor,
                  plus an attached <strong style={{color:'var(--cream)'}}>servant quarter</strong>. Floor plan will be updated accordingly.
                </p>
              </div>
            </div>
          </div>

          {/* Room Details */}
          <div className="reveal">
            <div className="eyebrow mb-6" style={{ color:'var(--gold)', fontSize:'0.6rem' }}>
              {tab === 'cottage' ? 'Cottage Plan — Room Breakdown' : 'Reception Block — Room Breakdown'}
            </div>
            <div className="flex flex-col gap-3">
              {rooms.map(r => (
                <div
                  key={r.name}
                  className="flex items-start gap-4 p-4 transition-all duration-300"
                  style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(201,168,76,0.1)' }}
                >
                  <div
                    className="w-3 h-3 mt-1 rounded-sm flex-shrink-0"
                    style={{ background: r.color, opacity:0.85 }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2 flex-wrap">
                      <span className="font-display text-sm" style={{ color:'var(--cream)' }}>{r.name}</span>
                      <span className="font-body text-xs" style={{ color:'var(--gold)' }}>{r.area}</span>
                    </div>
                    <div className="font-body text-xs mt-1" style={{ color:'rgba(201,216,216,0.55)' }}>
                      {r.dims}
                    </div>
                    {r.note && (
                      <div className="font-body text-xs mt-1 italic" style={{ color:'rgba(201,216,216,0.4)' }}>{r.note}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div
              className="mt-6 p-5 flex justify-between items-center"
              style={{ background:'rgba(201,168,76,0.1)', border:'1px solid rgba(201,168,76,0.3)' }}
            >
              <div>
                <div className="eyebrow text-[0.58rem]" style={{ color:'var(--gold)' }}>
                  {tab === 'cottage' ? 'Total Cottage Built Area' : 'Total Reception Built Area'}
                </div>
                <div className="font-display text-2xl mt-1" style={{ color:'var(--gold)' }}>
                  {tab === 'cottage' ? '74 sqmt' : '41 sqmt'}
                </div>
              </div>
              <div className="text-right">
                <div className="eyebrow text-[0.58rem]" style={{ color:'rgba(201,216,216,0.6)' }}>Configuration</div>
                <div className="font-body text-xs mt-1" style={{ color:'var(--cream)' }}>
                  {tab === 'cottage' ? '2 BHK + Deck (G+1 planned)' : 'Reception + 2 Toilets + Pantry'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Club & Common Areas */}
        <div className="mt-16 reveal">
          <div className="eyebrow mb-8 text-center" style={{ color:'var(--gold)' }}>Common Development Areas</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title:'Club / Party Hall',   area:'62 sqmt',   note:'Expandable — Multilevel Kitchen & Restaurant planned', icon:'🥂' },
              { title:'Terrace Deck',         area:'40 sqmt',   note:'Above Party Hall — open terrace with panoramic views', icon:'🌅' },
              { title:'Heated Swimming Pool', area:'Common',    note:'Temperature-controlled for year-round use by all residents', icon:'🏊' },
            ].map(c => (
              <div
                key={c.title}
                className="p-6 flex flex-col gap-3"
                style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(201,168,76,0.15)' }}
              >
                <span style={{ fontSize:'1.6rem' }}>{c.icon}</span>
                <div className="font-display text-base" style={{ color:'var(--cream)' }}>{c.title}</div>
                <div className="font-display text-xl" style={{ color:'var(--gold)' }}>{c.area}</div>
                <p className="font-body text-xs leading-relaxed" style={{ color:'rgba(201,216,216,0.55)' }}>{c.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 360° Virtual Tour CTA ── */}
        <div className="mt-20 reveal">
          <div
            className="relative overflow-hidden"
            style={{ border:'1px solid rgba(201,168,76,0.25)' }}
          >
            {/* Background image */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, rgba(13,31,13,0.92) 0%, rgba(26,46,26,0.80) 50%, rgba(13,31,13,0.92) 100%),
                             url('https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=80') center/cover`,
              }}
            />

            <div className="relative z-10 grid md:grid-cols-2 gap-0">

              {/* Left — Text */}
              <div className="p-10 md:p-14 flex flex-col justify-center">

                <div className="eyebrow mb-4 flex items-center gap-3" style={{ color:'var(--gold)', fontSize:'0.6rem' }}>
                  <span style={{ width:20, height:1, background:'var(--gold)', display:'inline-block' }} />
                  Immersive Experience
                </div>

                <h3 className="section-title text-3xl md:text-4xl mb-5" style={{ color:'var(--cream)' }}>
                  Walk Through Every Room<br />
                  <em style={{ color:'var(--gold-lt)' }}>Before You Visit</em>
                </h3>

                <p className="font-body text-sm leading-relaxed mb-8" style={{ color:'rgba(201,216,216,0.7)' }}>
                  Our 360° virtual tour puts you inside the cottage — explore the living room,
                  bedrooms, kitchen, bathroom and deck in real scale. Navigate room to room
                  just like a game, from anywhere in the world.
                </p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {[
                    { icon:'🖱', text:'Drag to look around' },
                    { icon:'🔵', text:'Click arrows to move' },
                    { icon:'🗺', text:'Live floor plan map' },
                    { icon:'📱', text:'Works on mobile' },
                  ].map(f => (
                    <div
                      key={f.text}
                      className="flex items-center gap-2 px-3 py-1.5 font-body text-xs"
                      style={{
                        background: 'rgba(201,168,76,0.1)',
                        border: '1px solid rgba(201,168,76,0.2)',
                        color: 'rgba(201,216,216,0.8)',
                      }}
                    >
                      <span>{f.icon}</span>
                      {f.text}
                    </div>
                  ))}
                </div>

                <a
                  href="/virtual-tour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 font-display text-sm tracking-[0.18em] uppercase px-10 py-5 self-start transition-all duration-300 group"
                  style={{ background:'var(--gold)', color:'#0d1f0d' }}
                  onMouseEnter={e => { e.currentTarget.style.background='var(--gold-lt)'; e.currentTarget.style.transform='translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='var(--gold)'; e.currentTarget.style.transform='translateY(0)'; }}
                >
                  {/* Animated play icon */}
                  <span
                    style={{
                      width: 32, height: 32,
                      borderRadius: '50%',
                      background: 'rgba(13,31,13,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <svg width="12" height="14" viewBox="0 0 12 14" fill="#0d1f0d">
                      <path d="M1 1l10 6-10 6V1z"/>
                    </svg>
                  </span>
                  Enter 360° Virtual Tour
                </a>
              </div>

              {/* Right — Room previews grid */}
              <div className="hidden md:grid grid-cols-2 gap-px" style={{ background:'rgba(201,168,76,0.1)' }}>
                {[
                  { label:'Reception',    img:'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=400&q=70' },
                  { label:'Living Room',  img:'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&q=70' },
                  { label:'Bedroom',      img:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=70' },
                  { label:'Deck View',    img:'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&q=70' },
                ].map((room, i) => (
                  <a
                    key={room.label}
                    href="/virtual-tour"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative overflow-hidden group block"
                    style={{ aspectRatio:'1' }}
                  >
                    <img
                      src={room.img}
                      alt={room.label}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      style={{ filter:'brightness(0.55)' }}
                    />
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background:'rgba(13,31,13,0.6)' }}
                    >
                      <div
                        style={{
                          width:36, height:36, borderRadius:'50%',
                          background:'rgba(201,168,76,0.9)',
                          display:'flex', alignItems:'center', justifyContent:'center',
                        }}
                      >
                        <svg width="10" height="12" viewBox="0 0 10 12" fill="#0d1f0d">
                          <path d="M1 1l8 5-8 5V1z"/>
                        </svg>
                      </div>
                      <span className="font-body text-xs tracking-widest uppercase" style={{ color:'var(--gold)' }}>Enter</span>
                    </div>
                    {/* Label */}
                    <div
                      className="absolute bottom-0 left-0 right-0 px-3 py-2"
                      style={{ background:'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}
                    >
                      <span className="font-body text-xs tracking-wide" style={{ color:'rgba(201,216,216,0.85)' }}>
                        {room.label}
                      </span>
                    </div>
                    {/* 360 badge on first tile */}
                    {i === 0 && (
                      <div
                        className="absolute top-3 right-3 px-2 py-1 font-body text-[0.55rem] tracking-widest uppercase"
                        style={{ background:'var(--gold)', color:'#0d1f0d' }}
                      >
                        360°
                      </div>
                    )}
                  </a>
                ))}
              </div>

            </div>
          </div>
        </div>
        {/* ── End Virtual Tour CTA ── */}

      </div>
    </section>
  )
}