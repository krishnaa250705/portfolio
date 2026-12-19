import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navigation } from '../data/company'
import { Brand } from './Brand'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-18% 0px -65% 0px' })
    navigation.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return <header className="site-header">
    <div className="nav-wrap">
      <Brand />
      <nav className={'navigation ' + (open ? 'is-open' : '')} aria-label="Main navigation" id="main-navigation">
        {navigation.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={'#' + id} onClick={() => { setActive(id); setOpen(false) }}>{label}</a>)}
        <a className="mobile-quote" href="#contact" onClick={() => setOpen(false)}>Get a Quote <ArrowUpRight size={16}/></a>
      </nav>
      <a href="#contact" className="button button-primary nav-quote">Get a Quote <ArrowUpRight size={16}/></a>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
