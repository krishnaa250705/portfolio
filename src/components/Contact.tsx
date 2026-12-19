import { useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { company, services } from '../data/company'
import { SectionHeading } from './SectionHeading'

type FormValues = { name: string; phone: string; email: string; service: string; message: string }
type Errors = Partial<Record<keyof FormValues, string>>
const initial: FormValues = { name: '', phone: '', email: '', service: '', message: '' }

export function Contact({ selectedService, setSelectedService }: { selectedService: string; setSelectedService: (value: string) => void }) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const service = selectedService || values.service
  const update = (key: keyof FormValues, value: string) => {
    if (key === 'service') setSelectedService(value)
    setValues(current => ({ ...current, [key]: value }))
    setErrors(current => ({ ...current, [key]: undefined }))
    setStatus('')
  }
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = { ...values, service }
    const next: Errors = {}
    if (!data.name.trim()) next.name = 'Please enter your full name.'
    if (!/^\+?[\d\s().-]{7,20}$/.test(data.phone.trim())) next.phone = 'Please enter a valid phone number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) next.email = 'Please enter a valid email address.'
    if (!data.service) next.service = 'Please choose a service.'
    if (!data.message.trim()) next.message = 'Please describe your project.'
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById('field-' + Object.keys(next)[0])?.focus()
      return
    }
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()
    if (!endpoint) {
      const body = 'Name: ' + data.name + '\nPhone: ' + data.phone + '\nEmail: ' + data.email + '\nService: ' + data.service + '\n\nProject details:\n' + data.message
      window.location.href = 'mailto:' + company.email + '?subject=' + encodeURIComponent('Project enquiry: ' + data.service) + '&body=' + encodeURIComponent(body)
      setStatus('Your email draft is ready in your email app. Please send it to complete your enquiry.')
      return
    }
    setSending(true)
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      if (!response.ok) throw new Error('Submission failed')
      setStatus('Thank you. Your enquiry was submitted successfully.')
      setValues(initial)
      setSelectedService('')
    } catch {
      setStatus('Your enquiry could not be submitted. Please try again or email us directly.')
    } finally { setSending(false) }
  }
  const field = (key: 'name' | 'phone' | 'email', label: string, type: string, autoComplete: string) => <div className="field">
    <label htmlFor={'field-' + key}>{label} <span>*</span></label>
    <input id={'field-' + key} type={type} autoComplete={autoComplete} value={values[key]} onChange={e => update(key, e.target.value)} required aria-invalid={!!errors[key]} aria-describedby={errors[key] ? 'error-' + key : undefined}/>
    {errors[key] && <small id={'error-' + key} className="field-error">{errors[key]}</small>}
  </div>
  return <section id="contact" className="section contact-section"><div className="container">
    <SectionHeading label="GET IN TOUCH" title="Let’s Discuss Your Project" description="Tell us what you have in mind and we’ll help you take the next step."/>
    <div className="contact-grid">
      <div className="contact-info">
        <h3>Contact Triveda Adds</h3>
        <div className="contact-line"><MapPin/><div><strong>Office</strong><p>{company.address}</p></div></div>
        <div className="contact-line"><Phone/><div><strong>Call</strong><a href={company.phoneLink}>{company.phone}</a></div></div>
        <div className="contact-line"><Mail/><div><strong>Email</strong><a href={'mailto:' + company.email}>{company.email}</a></div></div>
        <div className="contact-links">
          <a href={company.phoneLink}><Phone size={16}/> Call Now</a>
          <a href={'mailto:' + company.email}><Mail size={16}/> Email</a>
          <a href={company.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>
        </div>
        <div className="map-wrap"><iframe title="Map of Digital Palace, Poochackal, Cherthala" src={company.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
        <a className="text-link" href={company.mapsLink} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={16}/></a>
      </div>
      <form className="enquiry-form" onSubmit={submit} noValidate>
        <h3>Send an Enquiry</h3>
        <div className="form-row">{field('name', 'Full Name', 'text', 'name')}{field('phone', 'Phone Number', 'tel', 'tel')}</div>
        {field('email', 'Email Address', 'email', 'email')}
        <div className="field"><label htmlFor="field-service">Service Required <span>*</span></label>
          <select id="field-service" value={service} onChange={e => update('service', e.target.value)} required aria-invalid={!!errors.service} aria-describedby={errors.service ? 'error-service' : undefined}>
            <option value="">Select a service</option>{[...services.map(s => s.title), 'Other'].map(s => <option key={s}>{s}</option>)}
          </select>{errors.service && <small id="error-service" className="field-error">{errors.service}</small>}
        </div>
        <div className="field"><label htmlFor="field-message">Project Details / Message <span>*</span></label>
          <textarea id="field-message" rows={5} value={values.message} onChange={e => update('message', e.target.value)} required aria-invalid={!!errors.message} aria-describedby={errors.message ? 'error-message' : undefined}/>
          {errors.message && <small id="error-message" className="field-error">{errors.message}</small>}
        </div>
        <button className="button button-primary" type="submit" disabled={sending}>{sending ? 'Submitting…' : 'Submit Enquiry'} <ArrowRight size={17}/></button>
        {!import.meta.env.VITE_FORMSPREE_ENDPOINT && <p className="form-hint">This opens an email draft in your email app.</p>}
        {status && <p className="form-status" role="status">{status}</p>}
      </form>
    </div>
  </div></section>
}
