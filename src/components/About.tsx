import { Aperture, Compass, Lightbulb, MessageSquareText, Target, Telescope } from 'lucide-react'
import { SectionHeading } from './SectionHeading'

const reasons = [
  { icon: Lightbulb, title: 'Creative Thinking' },
  { icon: MessageSquareText, title: 'Professional Visual Communication' },
  { icon: Aperture, title: 'Innovative Advertising Solutions' },
  { icon: Compass, title: 'Customer-Focused Approach' },
]

export function About() {
  return <section id="about" className="section about-section">
    <div className="container">
      <div className="about-grid">
        <div>
          <SectionHeading label="ABOUT US" title="Creativity That Brings Ideas to Life."/>
          <p>Triveda Adds is an advertising and creative media company based in Poochackal, Cherthala, Kerala. We believe every idea has the potential to become something remarkable.</p>
          <p>Our work focuses on digital advertising, social media marketing, video production and event advertising.</p>
          <p>We aim to transform imagination into meaningful visual communication and help businesses and individuals present their ideas to the world.</p>
        </div>
        <div className="purpose-panel">
          <div className="purpose-item"><span className="purpose-icon"><Target/></span><div><h3>Our Mission</h3><p>To transform ideas into impactful creative experiences through innovative advertising and visual communication.</p></div></div>
          <div className="purpose-item"><span className="purpose-icon"><Telescope/></span><div><h3>Our Vision</h3><p>To become a trusted creative advertising and media brand, delivering meaningful visual experiences to customers across India.</p></div></div>
        </div>
      </div>
      <div className="reasons"><h3>Why Choose Triveda Adds?</h3>
        <div className="reason-grid">{reasons.map(({ icon: Icon, title }) => <div className="reason-card" key={title}><Icon size={22}/><span>{title}</span></div>)}</div>
      </div>
    </div>
  </section>
}
