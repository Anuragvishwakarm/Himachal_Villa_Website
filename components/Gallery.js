'use client'
import { useState } from 'react'

const imgs = [
  { src:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80', label:'Mountain Landscape', span:'col-span-2 row-span-2' },
  { src:'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80', label:'Pine Forest Views', span:'col-span-1' },
  { src:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', label:'Valley Panorama', span:'col-span-1' },
  { src:'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&q=80', label:'Mountain Architecture', span:'col-span-1' },
  { src:'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&q=80', label:'Interior Living Space', span:'col-span-1' },
  { src:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80', label:'Sunrise from Hills', span:'col-span-1' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="gallery" className="py-28" style={{ background:'var(--pine)' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        <div className="text-center mb-14 reveal">
          <div className="eyebrow mb-4 flex items-center justify-center gap-3" style={{ color:'var(--gold)' }}>
            <span style={{ width:24, height:1, background:'var(--gold)', display:'inline-block' }} />
            Himachal Living
            <span style={{ width:24, height:1, background:'var(--gold)', display:'inline-block' }} />
          </div>
          <h2 className="section-title text-4xl md:text-5xl" style={{ color:'var(--cream)' }}>
            Life at<br /><em style={{ color:'var(--gold-lt)' }}>Sadhori Heights</em>
          </h2>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-3 gap-2 auto-rows-[220px] reveal">
          {imgs.map((img, i) => (
            <div
              key={i}
              className={`${img.span} overflow-hidden relative cursor-pointer group`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-90"
                style={{ filter:'brightness(0.75)' }}
              />
              <div
                className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background:'linear-gradient(to top, rgba(13,31,13,0.8) 0%, transparent 60%)' }}
              >
                <span className="font-display text-base" style={{ color:'var(--cream)' }}>{img.label}</span>
              </div>
              <div
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background:'rgba(201,168,76,0.9)' }}
              >
                <span style={{ color:'#0d1f0d', fontSize:'0.9rem' }}>⊕</span>
              </div>
            </div>
          ))}
        </div>

        {/* Site photo if available */}
        <div className="mt-6 reveal">
          <div
            className="relative overflow-hidden"
            style={{ height:320 }}
          >
            <img
              src="/site-photo.jpeg"
              alt="Actual site — Fatehpur Sadhori"
              className="w-full h-full object-cover"
              style={{ filter:'brightness(0.8)' }}
              onError={e => { e.target.parentElement.style.display='none'; }}
            />
            <div
              className="absolute inset-0 flex flex-col justify-end p-8"
              style={{ background:'linear-gradient(to top, rgba(13,31,13,0.85) 0%, transparent 60%)' }}
            >
              <div className="eyebrow text-[0.58rem] mb-2" style={{ color:'var(--gold)' }}>Actual Site Photo</div>
              <div className="font-display text-xl" style={{ color:'var(--cream)' }}>
                Fatehpur Sadhori — The Land
              </div>
              <p className="font-body text-xs mt-2" style={{ color:'rgba(201,216,216,0.7)' }}>
                The actual development site showing the natural landscape and terrain
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-6"
          style={{ background:'rgba(13,31,13,0.95)', backdropFilter:'blur(20px)' }}
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.label}
              className="w-full max-h-[80vh] object-contain"
            />
            <div className="flex justify-between items-center mt-4">
              <span className="font-display text-base" style={{ color:'var(--cream)' }}>{lightbox.label}</span>
              <button
                onClick={() => setLightbox(null)}
                className="font-body text-xs tracking-widest uppercase px-5 py-2 border"
                style={{ borderColor:'var(--gold)', color:'var(--gold)', background:'transparent' }}
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
