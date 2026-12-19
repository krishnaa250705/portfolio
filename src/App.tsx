import { useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { About } from './components/About'
import { ManagingDirector } from './components/ManagingDirector'
import { Portfolio, Gallery } from './components/Portfolio'
import { ShortFilms } from './components/ShortFilms'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Modal } from './components/Modal'
import { company, services } from './data/company'

export default function App() {
  const [serviceIndex, setServiceIndex] = useState<number | null>(null)
  const [selectedService, setSelectedService] = useState('')
  const quote = (index: number) => {
    setSelectedService(services[index].title)
    setServiceIndex(null)
    window.location.hash = 'contact'
  }
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar/>
    <main id="main">
      <Hero/><Services onSelect={setServiceIndex}/><About/><ManagingDirector/>
      <Portfolio/><ShortFilms/><Gallery/><Contact selectedService={selectedService} setSelectedService={setSelectedService}/>
    </main>
    <Footer/>
    <a className="whatsapp-float" href={company.whatsapp + '?text=' + encodeURIComponent(company.whatsappMessage)} target="_blank" rel="noreferrer" aria-label="Discuss a project on WhatsApp"><MessageCircle size={23}/><span>WhatsApp</span></a>
    {serviceIndex !== null && <Modal title={services[serviceIndex].title} onClose={() => setServiceIndex(null)}>
      <span className="small-label">OUR SERVICES</span><h3>{services[serviceIndex].title}</h3>
      <p>{services[serviceIndex].description}</p>
      <button className="button button-primary" onClick={() => quote(serviceIndex)}>Enquire about this service <ArrowRight size={17}/></button>
    </Modal>}
  </>
}
