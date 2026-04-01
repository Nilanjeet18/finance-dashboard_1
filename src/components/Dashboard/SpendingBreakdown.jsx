import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { spendingByCategory } from '../../data/mockData'
import { fmt } from '../../utils/helpers'

const COLORS = ['#c8f04a', '#4af0c8', '#f04a6a', '#f0c84a', '#c84af0']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--surface2)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '10px 16px', fontSize: 13,
    }}>
      <p style={{ color: 'var(--text2)' }}>{payload[0].name}</p>
      <p style={{ color: payload[0].payload.fill, fontWeight: 600 }}>{fmt(payload[0].value)}</p>
    </div>
  )
}

export default function SpendingBreakdown() {
  const total = spendingByCategory.reduce((a, c) => a + c.value, 0)
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: '22px 24px',
    }}>
      <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 20 }}>Spending Breakdown</p>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={spendingByCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
            {spendingByCategory.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
        {spendingByCategory.map((c, i) => (
          <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i % COLORS.length], display: 'inline-block' }} />
              <span style={{ color: 'var(--text2)', fontSize: 13 }}>{c.name}</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{Math.round(c.value / total * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}