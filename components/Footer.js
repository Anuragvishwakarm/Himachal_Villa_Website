'use client'

export default function Footer() {
  const year = new Date().getFullYear()

  const cols = [
    {
      title: 'Quick Links',
      links: [
        { label:'About the Project', href:'#about' },
        { label:'Plot Collection',   href:'#cottages' },
        { label:'Floor Plan',        href:'#floorplan' },
        { label:'Amenities',         href:'#amenities' },
        { label:'Location',          href:'#location' },
        { label:'Gallery',           href:'#gallery' },
      ]
    },
    {
      title: 'Properties',
      links: [
        { label:'Plot 01 — 141 sqmt', href:'#cottages' },
        { label:'Plot 02 — 138 sqmt', href:'#cottages' },
        { label:'Plot 03 — 129 sqmt', href:'#cottages' },
        { label:'Plot 04 — 150 sqmt', href:'#cottages' },
        { label:'Plot 05 — 116 sqmt', href:'#cottages' },
        { label:'Plot 06 — 128 sqmt', href:'#cottages' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { label:'RERA Registration',  href:'#' },
        { label:'Privacy Policy',     href:'#' },
        { label:'Terms & Conditions', href:'#' },
        { label:'Disclaimer',         href:'#' },
        { label:'Download Brochure',  href:'#' },
      ]
    },
  ]

  return (
    <footer style={{ background:'#080f08', borderTop:'1px solid rgba(201,168,76,0.15)' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16 pt-16 pb-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-5">
              <div className="font-display text-lg tracking-widest" style={{ color:'var(--gold)' }}>
                Sadhori Heights
              </div>
              <div className="font-body text-xs tracking-[0.3em] mt-1" style={{ color:'rgba(201,216,216,0.45)' }}>
                FATEHPUR SADHORI · HIMACHAL PRADESH
              </div>
            </div>
            <p className="font-body text-xs leading-relaxed mb-6" style={{ color:'rgba(201,216,216,0.5)' }}>
              Six exclusive weekend cottages in the Himalayan foothills — crafted for those
              who seek stillness, altitude, and a home among the pine forests.
            </p>
            <div className="flex flex-col gap-2 text-xs" style={{ color:'rgba(201,216,216,0.5)' }}>
              <div>
                <span style={{ color:'var(--gold)', marginRight:8 }}>Architect</span>
                Ar. Vishesh Tiwari
              </div>
              <div>
                <span style={{ color:'var(--gold)', marginRight:8 }}>Firm</span>
                Allied Arcon
              </div>
              <div>
                <span style={{ color:'var(--gold)', marginRight:8 }}>Proposal</span>
                22 November 2025
              </div>
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.title}>
              <div className="eyebrow mb-5 text-[0.6rem]" style={{ color:'var(--gold)' }}>{col.title}</div>
              <ul className="flex flex-col gap-3 list-none">
                {col.links.map(l => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="font-body text-xs transition-colors duration-200"
                      style={{ color:'rgba(201,216,216,0.5)', textDecoration:'none' }}
                      onMouseEnter={e => (e.target.style.color = 'var(--cream)')}
                      onMouseLeave={e => (e.target.style.color = 'rgba(201,216,216,0.5)')}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Gold rule */}
        <div
          style={{
            height: 1,
            background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.35), transparent)',
            marginBottom: 28,
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs" style={{ color:'rgba(201,216,216,0.35)' }}>
            © {year} Sadhori Heights · Proposed Weekend Cottages, Fatehpur Sadhori, Himachal Pradesh.
            All rights reserved.
          </p>
          <p className="font-body text-xs text-center" style={{ color:'rgba(201,216,216,0.25)' }}>
            Prices are indicative and subject to change. Images are for illustration purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}
