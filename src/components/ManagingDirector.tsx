import { Quote, UserRound } from 'lucide-react'
import { director } from '../data/company'
import { SectionHeading } from './SectionHeading'

export function ManagingDirector() {
  return <section id="director" className="section director-section">
    <div className="container">
      <SectionHeading label="LEADERSHIP" title="Meet Our Managing Director"/>
      <div className="director-card">
        <div className="portrait-frame">
          {director.published && director.photo
            ? <img src={import.meta.env.BASE_URL + director.photo.replace(/^\//, '')} alt={'Portrait of ' + director.name} loading="lazy"/>
            : <div className="portrait-placeholder"><div className="portrait-icon"><UserRound strokeWidth={1}/></div><span>Portrait to be added</span></div>}
        </div>
        <div className="director-details">
          <span className="small-label">TRIVEDA ADDS LEADERSHIP</span>
          <h3>{director.published ? director.name : 'Managing Director'}</h3>
          <p className="director-role">{director.designation}</p>
          {director.published ? <>
            {[director.qualification, director.background, director.experience].filter(Boolean).length > 0 && <div className="profile-facts">{[director.qualification, director.background, director.experience].filter(Boolean).map(f => <span key={f}>{f}</span>)}</div>}
            {director.biography && <p>{director.biography}</p>}
            {director.message && <blockquote><Quote size={18}/>{director.message}</blockquote>}
            {director.vision && <p><strong>Leadership vision </strong>{director.vision}</p>}
            {director.links.map(link => <a className="text-link" key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}</a>)}
          </> : <p>Meet the leadership behind Triveda Adds. The company’s verified director profile and personal message will be available here.</p>}
        </div>
      </div>
    </div>
  </section>
}
