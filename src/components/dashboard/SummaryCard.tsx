import './SummaryCard.css'

export interface SummaryCardProps {
  title: string
  value: string
  description: string
  /** Accent colour shown on the card's top border and title marker. */
  tone?: 'neutral' | 'success' | 'danger' | 'warning'
}

function SummaryCard({
  title,
  value,
  description,
  tone = 'neutral',
}: SummaryCardProps) {
  return (
    <article className={`summary-card summary-card--${tone}`}>
      <h3 className="summary-card__title">{title}</h3>
      <p className="summary-card__value">{value}</p>
      <p className="summary-card__description">{description}</p>
    </article>
  )
}

export default SummaryCard
