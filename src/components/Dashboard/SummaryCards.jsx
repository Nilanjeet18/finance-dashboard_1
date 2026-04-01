import React from 'react'
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { calcSummary, fmt } from '../../utils/helpers'

const cards = (s) => [
  { label: 'Total Income',   value: fmt(s.income),  Icon: TrendingUp,   color: 'var(--green)' },
  { label: 'Total Expenses', value: fmt(s.expense), Icon: TrendingDown, color: 'var(--red)'   },
  { label: 'Net Balance',    value: fmt(s.net),     Icon: Wallet,       color: 'var(--accent)'},
]

export default function SummaryCards() {
  const { transactions } = useApp()
  const summary = calcSummary(transactions)

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
      {cards(summary).map(({ label, value, Icon, color }) => (
        <div key={label} style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '22px 24px',
          display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text2)', fontSize: 13 }}>{label}</span>
            <span style={{
              background: color + '22', color, borderRadius: 8, padding: '6px',
              display: 'flex', alignItems: 'center',
            }}><Icon size={15} /></span>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color }}>{value}</span>
        </div>
      ))}
    </div>
  )
}