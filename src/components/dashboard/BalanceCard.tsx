import './BalanceCard.css'

function BalanceCard() {
  return (
    <section className="balance-card" aria-labelledby="balance-card-title">
      <h2 id="balance-card-title" className="balance-card__label">
        Available Balance
      </h2>
      <p className="balance-card__amount">PKR --,---.--</p>
      <p className="balance-card__account">Account No. •••• ••••</p>
    </section>
  )
}

export default BalanceCard
