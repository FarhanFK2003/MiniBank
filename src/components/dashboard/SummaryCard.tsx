import './SummaryCard.css'

interface SummaryCardProps {
  title: string
  value: string
  description: string
}

function SummaryCard({ title, value, description }: SummaryCardProps) {
  return (
    <article className="summary-card">
      <h3 className="summary-card__title">{title}</h3>
      <p className="summary-card__value">{value}</p>
      <p className="summary-card__description">{description}</p>
    </article>
  )
}

export default SummaryCard
