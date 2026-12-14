interface SectionTitleProps {
  children: React.ReactNode
  eyebrow?: string
}

export function SectionTitle({ children, eyebrow }: SectionTitleProps) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{children}</h2>
    </div>
  )
}
