import { ArrowUp, MapPin, Mail, Phone } from 'lucide-react'
import { company, navigation, services } from '../data/company'
import { Brand } from './Brand'

export function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div><Brand light/><p className="footer-slogan">{company.slogan}</p><p>Advertising and creative media from Cherthala, Kerala.</p>
        {company.socialLinks.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}</a>)}
      </div>
      <div><h3>Quick Navigation</h3><div className="footer-nav">{navigation.map(([name, id]) => <a key={id} href={'#' + id}>{name}</a>)}</div></div>
      <div><h3>Services</h3><div className="footer-nav">{services.map(s => <a href="#services" key={s.title}>{s.title}</a>)}</div></div>
      <div><h3>Contact</h3><div className="footer-contact"><span><MapPin size={16}/>{company.address}</span><a href={company.phoneLink}><Phone size={16}/>{company.phone}</a><a href={'mailto:' + company.email}><Mail size={16}/>{company.email}</a></div></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Triveda Adds. All Rights Reserved.</span><a href="#home">Back to top <ArrowUp size={15}/></a></div>
  </div></footer>
}
