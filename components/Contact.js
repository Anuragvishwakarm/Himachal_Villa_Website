'use client'
import { useState } from 'react'

export default function Contact({ onSchedule }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name:'', phone:'', email:'', interest:'', message:'' })

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const submit  = () => { if (form.name && form.phone) setSent(true) }

  const inputCls = "w-full px-4 py-3 font-body text-sm border outline-none transition-colors duration-200 bg-white"
  const inputStyle = { borderColor:'rgba(201,168,76,0.3)', color:'var(--stone)' }
  const focusIn  = e => (e.target.style.borderColor = 'var(--gold)')
  const focusOut = e => (e.target.style.borderColor = 'rgba(201,168,76,0.3)')

  return (
    <section id="contact" className="py-28" style={{ background:'var(--pine)' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        <div className="grid md:grid-cols-2 gap-16">

          {/* LEFT — Info */}
          <div className="reveal">
            <div className="eyebrow mb-4 flex items-center gap-3" style={{ color:'var(--gold)' }}>
              <span style={{ width:24, height:1, background:'var(--gold)', display:'inline-block' }} />
              Get in Touch
            </div>
            <h2 className="section-title text-4xl md:text-5xl mb-6" style={{ color:'var(--cream)' }}>
              Begin Your<br /><em style={{ color:'var(--gold-lt)' }}>Himalayan</em><br />Journey
            </h2>

            <p className="font-body leading-relaxed mb-10" style={{ color:'rgba(201,216,216,0.72)', fontSize:'0.95rem' }}>
              Our consultants are available to answer your questions, arrange personalised site visits,
              and walk you through the buying process — from plot selection to registration.
            </p>

            {/* Contact cards */}
            <div className="flex flex-col gap-4 mb-10">
              {[
                { icon:'📞', label:'Call Us',    val:'+91 XXXXX XXXXX', sub:'Mon–Sat, 9 AM – 7 PM' },
                { icon:'💬', label:'WhatsApp',   val:'+91 XXXXX XXXXX', sub:'Quick responses guaranteed' },
                { icon:'✉️', label:'Email',      val:'info@sadhoriheights.in', sub:'We reply within 24 hours' },
                { icon:'📍', label:'Site Office', val:'Fatehpur Sadhori, Himachal Pradesh', sub:'Visit by appointment' },
              ].map(c => (
                <div key={c.label}
                  className="flex items-start gap-4 p-4"
                  style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(201,168,76,0.12)' }}>
                  <span style={{ fontSize:'1.3rem', flexShrink:0, marginTop:2 }}>{c.icon}</span>
                  <div>
                    <div className="eyebrow text-[0.58rem] mb-1" style={{ color:'var(--gold)' }}>{c.label}</div>
                    <div className="font-body text-sm" style={{ color:'var(--cream)' }}>{c.val}</div>
                    <div className="font-body text-xs mt-0.5" style={{ color:'rgba(201,216,216,0.5)' }}>{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Schedule CTA */}
            <button
              onClick={onSchedule}
              className="flex items-center gap-3 font-display text-sm tracking-[0.18em] uppercase px-10 py-4 transition-all duration-300 hover:brightness-110 hover:scale-[1.02]"
              style={{ background:'var(--gold)', color:'#0d1f0d', border:'none' }}
            >
              📅 Schedule Site Visit
            </button>
          </div>

          {/* RIGHT — Form */}
          <div className="reveal">
            <div
              className="p-8"
              style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(201,168,76,0.18)' }}
            >
              {sent ? (
                <div className="py-12 text-center">
                  <div className="text-4xl mb-4">🏔️</div>
                  <div className="font-display text-2xl mb-3" style={{ color:'var(--gold)' }}>
                    Message Sent!
                  </div>
                  <p className="font-body text-sm" style={{ color:'rgba(201,216,216,0.7)' }}>
                    Thank you, {form.name}. Our team will reach out to {form.phone} within 2 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="eyebrow mb-6" style={{ color:'var(--gold)', fontSize:'0.6rem' }}>
                    Send an Enquiry
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="eyebrow text-[0.58rem] mb-2 block" style={{ color:'rgba(201,216,216,0.6)' }}>Full Name *</label>
                        <input name="name" value={form.name} onChange={handle} onFocus={focusIn} onBlur={focusOut}
                          className={inputCls} style={inputStyle} placeholder="Your name" />
                      </div>
                      <div>
                        <label className="eyebrow text-[0.58rem] mb-2 block" style={{ color:'rgba(201,216,216,0.6)' }}>Phone *</label>
                        <input name="phone" value={form.phone} onChange={handle} onFocus={focusIn} onBlur={focusOut}
                          className={inputCls} style={inputStyle} placeholder="+91 XXXXX XXXXX" />
                      </div>
                    </div>
                    <div>
                      <label className="eyebrow text-[0.58rem] mb-2 block" style={{ color:'rgba(201,216,216,0.6)' }}>Email</label>
                      <input name="email" type="email" value={form.email} onChange={handle} onFocus={focusIn} onBlur={focusOut}
                        className={inputCls} style={inputStyle} placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="eyebrow text-[0.58rem] mb-2 block" style={{ color:'rgba(201,216,216,0.6)' }}>Interested In</label>
                      <select name="interest" value={form.interest} onChange={handle} onFocus={focusIn} onBlur={focusOut}
                        className={inputCls} style={{ ...inputStyle, cursor:'pointer' }}>
                        <option value="">Select Plot</option>
                        {['Plot 01 — 141 sqmt','Plot 02 — 138 sqmt','Plot 03 — 129 sqmt','Plot 04 — 150 sqmt','Plot 05 — 116 sqmt','Plot 06 — 128 sqmt','Open to suggestions'].map(p=>(
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="eyebrow text-[0.58rem] mb-2 block" style={{ color:'rgba(201,216,216,0.6)' }}>Message</label>
                      <textarea name="message" value={form.message} onChange={handle} onFocus={focusIn} onBlur={focusOut} rows={4}
                        className={inputCls + ' resize-none'} style={inputStyle}
                        placeholder="Tell us what you're looking for — weekends, investment, retirement home..." />
                    </div>
                    <button
                      onClick={submit}
                      disabled={!form.name || !form.phone}
                      className="font-display text-sm tracking-[0.18em] uppercase py-4 transition-all duration-300"
                      style={{ background: form.name&&form.phone ? 'var(--gold)' : '#5a5050', color: form.name&&form.phone ? '#0d1f0d' : '#9a9090', border:'none', opacity: form.name&&form.phone?1:0.65 }}
                      onMouseEnter={e=>{ if(form.name&&form.phone) e.currentTarget.style.filter='brightness(1.1)' }}
                      onMouseLeave={e=>{ e.currentTarget.style.filter='' }}
                    >
                      Send Enquiry →
                    </button>

                    <p className="font-body text-xs text-center" style={{ color:'rgba(201,216,216,0.4)' }}>
                      Your information is private and will only be used to contact you about this project.
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* RERA note */}
            <div
              className="mt-4 p-4 flex items-start gap-3"
              style={{ background:'rgba(201,168,76,0.07)', border:'1px solid rgba(201,168,76,0.18)' }}
            >
              <span style={{ fontSize:'1rem', flexShrink:0 }}>📋</span>
              <div>
                <div className="eyebrow text-[0.55rem] mb-1" style={{ color:'var(--gold)' }}>RERA Compliant</div>
                <p className="font-body text-xs leading-relaxed" style={{ color:'rgba(201,216,216,0.6)' }}>
                  This project is proposed under full regulatory compliance. RERA registration
                  details will be shared upon request. Architect: Ar. Vishesh Tiwari, Allied Arcon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
