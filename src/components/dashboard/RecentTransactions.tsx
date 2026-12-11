import './RecentTransactions.css'

function RecentTransactions() {
  return (
    <section
      className="recent-transactions"
      aria-labelledby="recent-transactions-title"
    >
      <div className="recent-transactions__header">
        <h2 id="recent-transactions-title" className="recent-transactions__title">
          Recent Transactions
        </h2>
      </div>

      <div className="recent-transactions__empty">
        <p className="recent-transactions__empty-title">No transactions yet</p>
        <p className="recent-transactions__empty-text">
          Your recent activity will appear here.
        </p>
      </div>
    </section>
  )
}

export default RecentTransactions
