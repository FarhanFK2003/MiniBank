import BalanceCard from '../components/dashboard/BalanceCard'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import SummaryCard, {
  type SummaryCardProps,
} from '../components/dashboard/SummaryCard'
import './Page.css'

const SUMMARY_CARDS: SummaryCardProps[] = [
  {
    title: 'Monthly Income',
    value: 'PKR --',
    description: 'Total credits this month',
    tone: 'success',
  },
  {
    title: 'Monthly Spending',
    value: 'PKR --',
    description: 'Total debits this month',
    tone: 'danger',
  },
  {
    title: 'Pending Payments',
    value: '--',
    description: 'Awaiting processing',
    tone: 'warning',
  },
]

function DashboardPage() {
  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Welcome back, John</h1>
        <p className="page__subtitle">
          Here is an overview of your MiniBank account.
        </p>
      </div>

      <BalanceCard />

      <section className="page__grid" aria-label="Account summary">
        {SUMMARY_CARDS.map((card) => (
          <SummaryCard key={card.title} {...card} />
        ))}
      </section>

      <RecentTransactions />
    </div>
  )
}

export default DashboardPage
