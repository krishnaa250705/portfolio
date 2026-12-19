import { useState } from 'react'
import { ArrowUpRight, Image as ImageIcon, Images, Maximize2 } from 'lucide-react'
import { categories, gallery, portfolio } from '../data/company'
import { SectionHeading } from './SectionHeading'
import { ServiceVisual, type VisualKind } from './Visual'
import { Modal } from './Modal'

const kinds: VisualKind[] = ['digital', 'social', 'video', 'event']
type Preview = { title: string; src?: string; alt?: string; kind?: VisualKind }

export function Portfolio() {
  const [filter, setFilter] = useState('All')
  const [preview, setPreview] = useState<Preview | null>(null)
  const items: (Preview & { category: string })[] = portfolio.length
    ? portfolio.map(item => ({ ...item }))
    : categories.map((category, index) => ({ title: category + ' concept', category, kind: kinds[index] }))
  return <section id="work" className="section work-section">
    <div className="container">
      <SectionHeading label="PORTFOLIO" title="Our Work" description="Explore the creative disciplines behind our visual communication." dark/>
      <div className="filters" aria-label="Filter portfolio">
        {['All', ...categories].map(category => <button key={category} aria-pressed={filter === category} className={filter === category ? 'selected' : ''} onClick={() => setFilter(category)}>{category}</button>)}
      </div>
      {!portfolio.length && <p className="sample-note"><ImageIcon size={16}/> Concept illustrations shown as placeholders for company projects.</p>}
      <div className="work-grid">{items.filter(item => filter === 'All' || item.category === filter).map(item => <button className="work-card" key={item.title} onClick={() => setPreview(item)}>
        <div className="work-image">{item.src ? <img src={import.meta.env.BASE_URL + item.src.replace(/^\//, '')} alt={item.alt || item.title} loading="lazy"/> : <ServiceVisual kind={item.kind!}/>}<span className="expand-icon"><Maximize2 size={16}/></span></div>
        <div className="work-caption"><div><span>{item.category}</span><h3>{item.title}</h3></div><ArrowUpRight size={19}/></div>
      </button>)}</div>
    </div>
    {preview && <Modal title={preview.title} onClose={() => setPreview(null)}>
      <h3>{preview.title}</h3>
      {preview.src ? <img className="lightbox-image" src={import.meta.env.BASE_URL + preview.src.replace(/^\//, '')} alt={preview.alt || preview.title}/> : preview.kind && <ServiceVisual kind={preview.kind}/>}
    </Modal>}
  </section>
}

export function Gallery() {
  const [preview, setPreview] = useState<Preview | null>(null)
  return <section id="gallery" className="section gallery-section">
    <div className="container">
      <SectionHeading label="PHOTO COLLECTION" title="Gallery" description="Company activities, creative production and moments from behind the scenes."/>
      {gallery.length ? <div className="gallery-grid">{gallery.map(item => <button className="gallery-item" key={item.src} onClick={() => setPreview(item)}>
        <img src={import.meta.env.BASE_URL + item.src.replace(/^\//, '')} alt={item.alt} loading="lazy"/><span>{item.title}</span>
      </button>)}</div> : <div className="gallery-empty"><div className="gallery-icon"><Images size={30}/></div><div><h3>Company photo gallery</h3><p>Production and event photographs will appear here when the company adds its collection.</p></div></div>}
    </div>
    {preview && <Modal title={preview.title} onClose={() => setPreview(null)}><h3>{preview.title}</h3><img className="lightbox-image" src={import.meta.env.BASE_URL + preview.src!.replace(/^\//, '')} alt={preview.alt || preview.title}/></Modal>}
  </section>
}
