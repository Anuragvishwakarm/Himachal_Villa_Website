'use client'
import { useEffect, useRef, useState } from 'react'
import Navbar         from '../components/Navbar'
import Hero           from '../components/Hero'
import StatsBar       from '../components/StatsBar'
import About          from '../components/About'
import Cottages       from '../components/Cottages'
import FloorPlan      from '../components/FloorPlan'
import Amenities      from '../components/Amenities'
import Location       from '../components/Location'
import Gallery        from '../components/Gallery'
import Contact        from '../components/Contact'
import Footer         from '../components/Footer'
import Scheduler      from '../components/Scheduler'
import FloatingButtons from '../components/FloatingButtons'

export default function Home() {
  const [schedulerOpen, setSchedulerOpen] = useState(false)

  // Scroll-reveal observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = schedulerOpen ? 'hidden' : ''
  }, [schedulerOpen])

  const open  = () => setSchedulerOpen(true)
  const close = () => setSchedulerOpen(false)

  return (
    <>
      <Navbar onSchedule={open} />
      <main>
        <Hero      onSchedule={open} />
        <StatsBar />
        <About />
        <Cottages  onSchedule={open} />
        <FloorPlan />
        <Amenities />
        <Location />
        <Gallery />
        <Contact   onSchedule={open} />
      </main>
      <Footer />
      <FloatingButtons onSchedule={open} />
      <Scheduler isOpen={schedulerOpen} onClose={close} />
    </>
  )
}
