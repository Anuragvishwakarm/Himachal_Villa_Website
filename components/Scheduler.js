'use client'
import { useEffect, useState, useRef } from 'react'

const PLOTS = ['Plot 01 — 141 sqmt', 'Plot 02 — 138 sqmt', 'Plot 03 — 129 sqmt', 'Plot 04 — 150 sqmt', 'Plot 05 — 116 sqmt', 'Plot 06 — 128 sqmt', 'No preference — show all']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const MSHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

const steps = ['Choose Plot','Date & Time','Your Details','Confirm']

function Calendar({ onSelect, selected }) {
  const now = new Date()
  const [yr, setYr] = useState(now.getFullYear())
  const [mo, setMo] = useState(now.getMonth())

  const firstDay = new Date(yr, mo, 1).getDay()
  const daysIn   = new Date(yr, mo+1, 0).getDate()
  const today    = new Date(); today.setHours(0,0,0,0)

  const cells = []
  for (let i=0; i<firstDay; i++) cells.push(null)
  for (let d=1; d<=daysIn; d++) cells.push(d)

  const prevMo = () => { if (mo===0) { setMo(11); setYr(yr-1); } else setMo(mo-1); }
  const nextMo = () => { if (mo===11){ setMo(0); setYr(yr+1); } else setMo(mo+1); }

  const fmt = d => `${DAYS[new Date(yr,mo,d).getDay()]}, ${d} ${MSHORT[mo]} ${yr}`
  const isSelected = d => selected && selected.includes(`${d} ${MSHORT[mo]} ${yr}`)

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <button onClick={prevMo} className="w-9 h-9 border flex items-center justify-center transition-colors" style={{borderColor:'rgba(201,168,76,0.4)', color:'var(--cedar)'}}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(201,168,76,0.1)'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>‹</button>
        <span className="font-display text-base" style={{color:'var(--pine)'}}>{MONTHS[mo]} {yr}</span>
        <button onClick={nextMo} className="w-9 h-9 border flex items-center justify-center transition-colors" style={{borderColor:'rgba(201,168,76,0.4)', color:'var(--cedar)'}}
          onMouseEnter={e=>e.currentTarget.style.background='rgba(201,168,76,0.1)'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS.map(d=><div key={d} className="text-center font-body py-1" style={{fontSize:'0.6rem', letterSpacing:'0.2em', color:'var(--cedar)'}}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d,i) => {
          if (!d) return <div key={i} />
          const dt = new Date(yr,mo,d); dt.setHours(0,0,0,0)
          const isPast   = dt < today
          const isClosed = new Date(yr,mo,d).getDay()===1 // Mon closed
          const sel      = isSelected(d)
          return (
            <div
              key={i}
              onClick={() => !isPast && !isClosed && onSelect(fmt(d))}
              className={`cal-day h-9 flex items-center justify-center font-body text-sm rounded-sm transition-all duration-200
                ${isPast||isClosed ? 'past' : 'available'}
                ${sel ? 'selected' : ''}
              `}
              style={{
                background: sel ? 'var(--gold)' : undefined,
                color: sel ? 'white' : isPast||isClosed ? '#c0b0a0' : 'var(--stone)',
                fontSize:'0.85rem',
                cursor: isPast||isClosed ? 'not-allowed' : 'pointer',
              }}
              title={isClosed ? 'Closed on Mondays' : ''}
            >
              {d}
            </div>
          )
        })}
      </div>
      <p className="font-body text-xs mt-3" style={{color:'#9a8070'}}>Mondays are closed. Each visit takes approximately 2–3 hours.</p>
    </div>
  )
}

export default function Scheduler({ isOpen, onClose }) {
  const [step, setStep] = useState(1)
  const [plot, setPlot] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone,setPhone]= useState('')
  const [email,setEmail]= useState('')
  const [city, setCity] = useState('')
  const [transport, setTransport] = useState('Self Drive')
  const [note, setNote] = useState('')
  const [done, setDone] = useState(false)
  const [ref, setRef]   = useState('')
  const boxRef = useRef()

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setStep(1); setPlot(''); setDate(''); setTime(''); setDone(false)
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const fn = e => e.key==='Escape' && onClose()
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  const goStep = n => { setStep(n); boxRef.current?.scrollTo({top:0,behavior:'smooth'}); }

  const submit = () => {
    const r = 'FS-' + new Date().getFullYear() + '-' + Math.floor(1000+Math.random()*9000)
    setRef(r); setDone(true)
    document.getElementById('sched-steps')?.style.setProperty('display','none')
  }

  const times = ['10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM']
  const booked = ['12:00 PM','03:00 PM']

  if (!isOpen) return null

  return (
    <div className={`modal-overlay ${isOpen?'open':''}`} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
      <div className="modal-box" ref={boxRef}>

        {/* Header */}
        <div className="flex items-start justify-between p-7 pb-5 border-b" style={{borderColor:'rgba(201,168,76,0.2)', background:'linear-gradient(135deg, rgba(201,168,76,0.06), transparent)'}}>
          <div>
            <div className="eyebrow mb-2" style={{color:'var(--gold)', display:'flex', alignItems:'center', gap:10}}>
              <span style={{width:20, height:1, background:'var(--gold)', display:'inline-block'}}/>
              Fatehpur Sadhori Weekend Cottages
            </div>
            <h2 className="font-display text-2xl md:text-3xl" style={{color:'var(--pine)'}}>
              {done ? 'Visit Confirmed! 🎉' : <>Schedule Your <em style={{color:'var(--cedar)'}}>Site Visit</em></>}
            </h2>
          </div>
          <button onClick={onClose} className="w-10 h-10 border flex items-center justify-center transition-all" style={{borderColor:'rgba(201,168,76,0.3)', color:'#7a6050', flexShrink:0}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--cedar)';e.currentTarget.style.color='var(--cedar)'}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.3)';e.currentTarget.style.color='#7a6050'}}>
            ✕
          </button>
        </div>

        {/* Step indicators */}
        {!done && (
          <div id="sched-steps" className="flex border-b" style={{borderColor:'rgba(201,168,76,0.15)', background:'rgba(240,235,226,0.5)'}}>
            {steps.map((s,i) => {
              const n = i+1
              const isActive = step===n
              const isDone   = step>n
              return (
                <div key={s} className="flex-1 flex items-center gap-2 p-4" style={{borderRight: i<steps.length-1 ? '1px solid rgba(201,168,76,0.12)' : 'none'}}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center font-display text-xs flex-shrink-0 transition-all duration-300"
                    style={{background: isDone?'var(--cedar)': isActive?'var(--gold)': 'transparent', border:'1px solid '+(isDone||isActive?'transparent':'rgba(201,168,76,0.3)'), color: isDone||isActive?'white':'#9a8070'}}>
                    {isDone ? '✓' : n}
                  </div>
                  <span className="hidden sm:block font-body text-xs tracking-wide" style={{color: isActive?'var(--cedar)': isDone?'var(--cedar)':'#9a8070', fontWeight: isActive?500:400}}>{s}</span>
                </div>
              )
            })}
          </div>
        )}

        <div className="p-7">

          {/* DONE */}
          {done && (
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full border-2 flex items-center justify-center text-3xl mx-auto mb-6" style={{borderColor:'var(--gold)', background:'rgba(201,168,76,0.08)'}}>🏔️</div>
              <div className="font-display text-xl mb-2" style={{color:'var(--pine)'}}>Your visit is booked!</div>
              <div className="font-body text-xs mb-6 px-4 py-2 inline-block" style={{background:'rgba(201,168,76,0.1)', color:'var(--cedar)', border:'1px solid rgba(201,168,76,0.3)'}}>
                Reference: <strong>{ref}</strong>
              </div>
              <div className="p-5 text-left mb-6 mx-auto max-w-sm" style={{background:'rgba(26,46,26,0.06)', border:'1px solid rgba(26,46,26,0.15)'}}>
                {[['Plot', plot], ['Date', date], ['Time', time], ['Name', name||'Guest'], ['Phone', phone||'—']].map(([k,v])=>(
                  <div key={k} className="flex justify-between py-2 font-body text-sm" style={{borderBottom:'1px solid rgba(201,168,76,0.1)', color:'var(--stone)'}}>
                    <span style={{color:'#7a6050'}}>{k}</span><strong>{v}</strong>
                  </div>
                ))}
              </div>
              <p className="font-body text-xs mb-6" style={{color:'#7a6050'}}>
                Our team will call you within 2 hours to reconfirm. Please carry a valid Photo ID on the day of visit.
              </p>
              <button onClick={onClose} className="font-display text-sm tracking-widest uppercase px-10 py-3" style={{background:'var(--pine)', color:'var(--gold)', border:'none'}}>
                Close
              </button>
            </div>
          )}

          {/* STEP 1 */}
          {!done && step===1 && (
            <div>
              <p className="font-display italic text-base mb-6" style={{color:'var(--cedar)'}}>Which plot would you like to visit?</p>
              <div className="flex flex-col gap-3 mb-8">
                {PLOTS.map(p=>(
                  <div key={p} onClick={()=>setPlot(p)}
                    className="flex items-center gap-4 p-4 cursor-pointer transition-all duration-200"
                    style={{border:`1px solid ${plot===p?'var(--gold)':'rgba(201,168,76,0.2)'}`, background: plot===p?'rgba(201,168,76,0.07)':'white'}}>
                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                      style={{borderColor:'var(--gold)', background: plot===p?'var(--gold)':'transparent'}}>
                      {plot===p && <div className="w-2 h-2 rounded-full" style={{background:'white'}}/>}
                    </div>
                    <span className="font-body text-sm" style={{color:'var(--stone)'}}>{p}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-end pt-4" style={{borderTop:'1px solid rgba(201,168,76,0.15)'}}>
                <button disabled={!plot} onClick={()=>goStep(2)}
                  className="font-display text-sm tracking-widest uppercase px-10 py-3 transition-all duration-300"
                  style={{background: plot?'var(--pine)':'#ccc', color: plot?'var(--gold)':'white', border:'none', opacity: plot?1:0.5, cursor: plot?'pointer':'not-allowed'}}>
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {!done && step===2 && (
            <div>
              <Calendar onSelect={setDate} selected={date} />
              {date && (
                <div className="mt-6">
                  <div className="eyebrow text-[0.6rem] mb-3" style={{color:'var(--cedar)'}}>
                    Available Slots — <span style={{color:'var(--stone)', fontWeight:500}}>{date}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {times.map(t=>(
                      <div key={t} onClick={()=>!booked.includes(t)&&setTime(t)}
                        className={`time-slot py-3 text-center font-body text-xs border rounded-sm transition-all duration-200 ${booked.includes(t)?'booked':''}`}
                        style={{
                          borderColor: time===t?'var(--gold)':'rgba(201,168,76,0.25)',
                          background: time===t?'var(--gold)': booked.includes(t)?'#f0e8e8':'white',
                          color: time===t?'white': booked.includes(t)?'#c0a0a0':'var(--stone)',
                          cursor: booked.includes(t)?'not-allowed':'pointer',
                        }}>
                        {t}
                        {booked.includes(t)&&<div className="text-[0.55rem] mt-1">Booked</div>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex justify-between mt-6 pt-4" style={{borderTop:'1px solid rgba(201,168,76,0.15)'}}>
                <button onClick={()=>goStep(1)} className="font-body text-xs tracking-widest uppercase px-6 py-3 border transition-colors"
                  style={{borderColor:'rgba(201,168,76,0.3)', color:'#7a6050'}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor='var(--cedar)'} onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(201,168,76,0.3)'}>
                  ← Back
                </button>
                <button disabled={!date||!time} onClick={()=>goStep(3)}
                  className="font-display text-sm tracking-widest uppercase px-10 py-3 transition-all"
                  style={{background: (date&&time)?'var(--pine)':'#ccc', color:(date&&time)?'var(--gold)':'white', border:'none', opacity:(date&&time)?1:0.5, cursor:(date&&time)?'pointer':'not-allowed'}}>
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {!done && step===3 && (
            <div>
              <p className="font-display italic text-base mb-6" style={{color:'var(--cedar)'}}>A few details so we can personalise your visit</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="eyebrow text-[0.58rem] mb-2 block" style={{color:'var(--cedar)'}}>Full Name *</label>
                  <input value={name} onChange={e=>setName(e.target.value)} placeholder="Rajiv Sharma" className="w-full px-4 py-3 font-body text-sm border outline-none" style={{borderColor:'rgba(201,168,76,0.3)', color:'var(--stone)', background:'white'}}
                    onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.3)'}/>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="eyebrow text-[0.58rem] mb-2 block" style={{color:'var(--cedar)'}}>Phone *</label>
                  <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210" className="w-full px-4 py-3 font-body text-sm border outline-none" style={{borderColor:'rgba(201,168,76,0.3)', color:'var(--stone)', background:'white'}}
                    onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.3)'}/>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="eyebrow text-[0.58rem] mb-2 block" style={{color:'var(--cedar)'}}>Email</label>
                  <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="rajiv@email.com" type="email" className="w-full px-4 py-3 font-body text-sm border outline-none" style={{borderColor:'rgba(201,168,76,0.3)', color:'var(--stone)', background:'white'}}
                    onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.3)'}/>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="eyebrow text-[0.58rem] mb-2 block" style={{color:'var(--cedar)'}}>Travelling From</label>
                  <input value={city} onChange={e=>setCity(e.target.value)} placeholder="Delhi / Chandigarh..." className="w-full px-4 py-3 font-body text-sm border outline-none" style={{borderColor:'rgba(201,168,76,0.3)', color:'var(--stone)', background:'white'}}
                    onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.3)'}/>
                </div>
                <div className="col-span-2">
                  <label className="eyebrow text-[0.58rem] mb-3 block" style={{color:'var(--cedar)'}}>How will you travel?</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Self Drive','Cab / Taxi','Need Pickup Help'].map(t=>(
                      <div key={t} onClick={()=>setTransport(t)}
                        className="p-3 text-center cursor-pointer border transition-all duration-200"
                        style={{borderColor: transport===t?'var(--gold)':'rgba(201,168,76,0.2)', background: transport===t?'rgba(201,168,76,0.08)':'white'}}>
                        <div style={{fontSize:'1.2rem', marginBottom:4}}>{t==='Self Drive'?'🚗':t==='Cab / Taxi'?'🚕':'🏔️'}</div>
                        <div className="font-body text-xs" style={{color:'var(--stone)'}}>{t}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="eyebrow text-[0.58rem] mb-2 block" style={{color:'var(--cedar)'}}>Any questions or requests?</label>
                  <textarea value={note} onChange={e=>setNote(e.target.value)} rows={3} placeholder="E.g. Interested in Plot 01 and 04 both, would like architect to be present..." className="w-full px-4 py-3 font-body text-sm border outline-none resize-none" style={{borderColor:'rgba(201,168,76,0.3)', color:'var(--stone)', background:'white'}}
                    onFocus={e=>e.target.style.borderColor='var(--gold)'} onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.3)'}/>
                </div>
              </div>
              <div className="flex justify-between pt-4" style={{borderTop:'1px solid rgba(201,168,76,0.15)'}}>
                <button onClick={()=>goStep(2)} className="font-body text-xs tracking-widest uppercase px-6 py-3 border" style={{borderColor:'rgba(201,168,76,0.3)', color:'#7a6050'}}>← Back</button>
                <button disabled={!name||!phone} onClick={()=>goStep(4)}
                  className="font-display text-sm tracking-widest uppercase px-10 py-3"
                  style={{background:(name&&phone)?'var(--pine)':'#ccc', color:(name&&phone)?'var(--gold)':'white', border:'none', opacity:(name&&phone)?1:0.5}}>
                  Review →
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {!done && step===4 && (
            <div>
              <p className="font-display italic text-base mb-6" style={{color:'var(--cedar)'}}>Please review your booking details</p>
              <div className="mb-5" style={{border:'1px solid rgba(201,168,76,0.25)', background:'rgba(201,168,76,0.04)'}}>
                {[['Plot', plot],['Date', date],['Time', time],['Name', name],['Phone', phone],['Email', email||'—'],['From', city||'—'],['Transport', transport]].map(([k,v])=>(
                  <div key={k} className="flex justify-between px-5 py-3 font-body text-sm" style={{borderBottom:'1px solid rgba(201,168,76,0.1)', color:'var(--stone)'}}>
                    <span style={{color:'#7a6050'}}>{k}</span>
                    <strong style={{color: k==='Plot'||k==='Date'||k==='Time'?'var(--cedar)':'var(--stone)'}}>{v}</strong>
                  </div>
                ))}
                {note && (
                  <div className="px-5 py-3 font-body text-xs" style={{color:'#7a6050', borderTop:'1px solid rgba(201,168,76,0.1)'}}>
                    <strong>Note:</strong> {note}
                  </div>
                )}
              </div>
              <div className="p-4 flex gap-3 mb-6" style={{background:'rgba(26,46,26,0.06)', border:'1px solid rgba(26,46,26,0.15)'}}>
                <span style={{fontSize:'1rem', flexShrink:0}}>ℹ️</span>
                <p className="font-body text-xs leading-relaxed" style={{color:'#6b5c50'}}>
                  Our team will call within <strong>2 hours</strong> to confirm. Please carry a valid Photo ID.
                  Refreshments will be arranged at the site office.
                </p>
              </div>
              <div className="flex justify-between pt-4" style={{borderTop:'1px solid rgba(201,168,76,0.15)'}}>
                <button onClick={()=>goStep(3)} className="font-body text-xs tracking-widest uppercase px-6 py-3 border" style={{borderColor:'rgba(201,168,76,0.3)', color:'#7a6050'}}>← Edit</button>
                <button onClick={submit}
                  className="font-display text-sm tracking-widest uppercase px-10 py-3 transition-all duration-300 hover:brightness-110"
                  style={{background:'var(--gold)', color:'#0d1f0d', border:'none'}}>
                  ✓ Confirm Visit
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
