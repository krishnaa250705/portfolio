export const company = {
  name: 'Triveda Adds',
  slogan: "What's in your mind will present on the screen.",
  address: 'Digital Palace, Poochackal P.O., Cherthala, Kerala – 688526, India',
  phone: '+91 1234567890',
  phoneLink: 'tel:+911234567890',
  email: 'triveda@gmail.com',
  whatsapp: 'https://wa.me/911234567890',
  whatsappMessage: 'Hello Triveda Adds! I am interested in your advertising services. I would like to discuss a project.',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Digital+Palace%2C+Poochackal%2C+Cherthala%2C+Kerala+688526',
  mapsEmbed: 'https://maps.google.com/maps?q=Digital%20Palace%2C%20Poochackal%2C%20Cherthala%2C%20Kerala%20688526&output=embed',
  // Add only verified company profile URLs. Empty entries are hidden.
  socialLinks: [] as { label: string; url: string }[],
}

export const director = {
  // Add verified details and set published to true when the company approves them.
  published: false,
  name: '',
  designation: 'Managing Director, Triveda Adds',
  qualification: '',
  background: '',
  experience: '',
  biography: '',
  message: '',
  vision: '',
  // Place the verified portrait at public/images/md-profile.jpg and set this path.
  photo: '',
  links: [] as { label: string; url: string }[],
}

export const services = [
  { title: 'Digital Advertising', icon: 'digital', description: 'We create creative digital advertising solutions that help businesses communicate their message, strengthen their brand presence and connect with their target audience.' },
  { title: 'Social Media Marketing', icon: 'social', description: 'We help brands build their online presence through creative social media content, engaging campaigns and strategic digital communication.' },
  { title: 'Video Production', icon: 'video', description: 'From creative concepts to visual storytelling, we produce engaging video content that communicates ideas, captures attention and brings stories to life.' },
  { title: 'Event Advertising', icon: 'event', description: 'We create promotional campaigns and advertising materials that help events gain visibility, attract audiences and communicate their message effectively.' },
] as const

export const films = [
  { title: 'ബസ്സിലെ പ്രണയം', englishTitle: 'Busile Pranayam', id: 'ELS3fdCMqI8', fallback: 'Triveda Adds Short Film 01' },
  { title: 'ബസ്സിലെ പ്രണയം 2', englishTitle: 'Busile Pranayam 2', id: 'I4flKRUJliE', fallback: 'Triveda Adds Short Film 02' },
]

export type MediaItem = { title: string; category: string; src: string; alt: string }
// Add real company work here. Images live in public/images/portfolio or gallery.
export const portfolio: MediaItem[] = []
export const gallery: MediaItem[] = []
export const categories = ['Digital Advertising', 'Social Media Creatives', 'Video Production', 'Event Advertising']
export const navigation = [
  ['Home', 'home'], ['Services', 'services'], ['About Us', 'about'],
  ['Managing Director', 'director'], ['Our Work', 'work'],
  ['Short Films', 'films'], ['Gallery', 'gallery'], ['Contact Us', 'contact'],
] as const
