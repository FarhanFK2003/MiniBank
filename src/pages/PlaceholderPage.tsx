import './Page.css'

interface PlaceholderPageProps {
  title: string
}

function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">{title}</h1>
        <p className="page__subtitle">This section is under construction.</p>
      </div>

      <div className="page__placeholder">
        <p>{title} functionality will be available soon.</p>
      </div>
    </div>
  )
}

export default PlaceholderPage
