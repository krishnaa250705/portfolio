import { ArrowUpRight, Clapperboard, Megaphone, Monitor, Share2 } from 'lucide-react'
import { services } from '../data/company'
import { ServiceVisual } from './Visual'
import { SectionHeading } from './SectionHeading'

const icons = { digital: Monitor, social: Share2, video: Clapperboard, event: Megaphone }

export function Services({ onSelect }: { onSelect: (index: number) => void }) {
  return <section id="services" className="section services-section">
    <div className="container">
      <SectionHeading label="WHAT WE DO" title="Our Services" description="Creative solutions across the screens and spaces where your audience connects."/>
      <div className="service-grid">
        {services.map((service, index) => {
          const Icon = icons[service.icon]
          return <article className="service-card" key={service.title}>
            <ServiceVisual kind={service.icon}/>
            <div className="service-body">
              <span className="icon-box"><Icon size={20}/></span>
              <h3>{service.title}</h3><p>{service.description}</p>
              <button className="text-link" onClick={() => onSelect(index)}>Learn More <ArrowUpRight size={16}/></button>
            </div>
          </article>
        })}
      </div>
    </div>
  </section>
}
