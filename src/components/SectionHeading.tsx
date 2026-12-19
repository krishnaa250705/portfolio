export function SectionHeading({ label, title, description, dark = false }: { label: string; title: string; description?: string; dark?: boolean }) {
  return <div className={'section-heading ' + (dark ? 'heading-dark' : '')}>
    <div className="eyebrow"><span className="eyebrow-line"/>{label}</div>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
}
