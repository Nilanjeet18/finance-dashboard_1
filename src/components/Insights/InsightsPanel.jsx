import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useApp } from '../../context/AppContext'
import { fmt } from '../../utils/helpers'
import { CATEGORIES } from '../../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 16px', fontSize: 13 }}>
      <p style={{ color: 'var(--text2)', marginBottom: 4 }}>{label}</p>
      <p style={{ color: 'var(--accent2)', fontWeight: 600 }}>{fmt(payload[0].value)}</p>
    </div>
  )
}

export default function InsightsPanel() {
  const { transactions } = useApp()

  const byCategory = CATEGORIES.map(cat => ({
    name: cat,
    total: transactions.filter(t => t.category === cat).reduce((a, t) => a + Math.abs(t.amount), 0),
  })).filter(c => c.total > 0).sort((a, b) => b.total - a.total)

  const topExpense = transactions.filter(t => t.type === 'debit').sort((a, b) => a.amount - b.amount)[0]
  const avgTx = transactions.length ? transactions.reduce((a, t) => a + Math.abs(t.amount), 0) / transactions.length : 0
  const creditCount = transactions.filter(t => t.type === 'credit').length
  const debitCount  = transactions.filter(t => t.type === 'debit').length

  const stats = [
    { label: 'Avg Transaction', value: fmt(avgTx) },
    { label: 'Credit Entries',  value: creditCount },
    { label: 'Debit Entries',   value: debitCount  },
    { label: 'Top Expense',     value: topExpense ? topExpense.description : '—' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px 20px' }}>
            <p style={{ color: 'var(--text2)', fontSize: 12, marginBottom: 8 }}>{s.label}</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--accent2)' }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '22px 24px' }}>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 20 }}>Total by Category</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={byCategory} barSize={32}>
            <CartesianGrid stroke="var(--border)" vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="total" fill="var(--accent2)" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}