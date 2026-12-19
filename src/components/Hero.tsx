import { ArrowDownRight, ArrowRight, ArrowUpRight, Clapperboard, Megaphone, Monitor, Share2 } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export function Hero() {
  const reduced = useReducedMotion()
  return <>
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <div className="eyebrow"><span className="eyebrow-line"/> CREATIVE MEDIA · KERALA</div>
          <h1>Your Ideas.<br/>Our Creativity.<br/><span>Your Brand on</span><br/><span>the Screen.</span></h1>
          <p className="hero-slogan">“What's in your mind will present on the screen.”</p>
          <p className="hero-intro">Welcome to Triveda Adds, where creativity meets communication. We transform ideas into impactful visual experiences through digital advertising, social media marketing, video production and event advertising. Our mission is to bring your imagination to the screen and help your brand stand out.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">Explore Our Services <ArrowRight size={18}/></a>
            <a className="button button-outline" href="#work">View Our Work <ArrowUpRight size={17}/></a>
          </div>
          <a className="text-link hero-contact" href="#contact">Contact Us <ArrowDownRight size={16}/></a>
        </motion.div>
        <motion.div className="hero-art" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .65 }}>
          <img src={import.meta.env.BASE_URL + 'images/creative-stage.svg'} alt="Original illustration of a luminous digital advertising screen on a creative studio stage" fetchPriority="high"/>
          <div className="art-top"><span><i/> CREATIVE STUDIO</span><span>FIG. 01</span></div>
          <div className="art-bottom"><span>Visual communication</span><span className="art-cross">✳</span></div>
        </motion.div>
      </div>
    </section>
    <div className="discipline-band">
      <div className="container discipline-inner">
        <span className="band-label">OUR EXPERTISE</span>
        <span><Monitor/> Digital Advertising</span><span><Share2/> Social Media</span>
        <span><Clapperboard/> Video Production</span><span><Megaphone/> Event Advertising</span>
      </div>
    </div>
  </>
}
