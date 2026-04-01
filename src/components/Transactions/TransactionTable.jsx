import React from 'react'
import { fmt, fmtDate } from '../../utils/helpers'
import EmptyState from '../UI/EmptyState'

const badge = (cat) => ({
  display: 'inline-block', padding: '3px 10px', borderRadius: 99,
  fontSize: 11, fontWeight: 500, background: 'var(--surface2)',
  color: 'var(--text2)', border: '1px solid var(--border)',
})

export default function TransactionTable({ transactions }) {
  if (!transactions.length) return <EmptyState message="No transactions match your filters." />
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border)' }}>
            {['Date', 'Description', 'Category', 'Type', 'Amount'].map(h => (
              <th key={h} style={{ padding: '10px 14px', textAlign: 'left', color: 'var(--muted)', fontSize: 12, fontWeight: 500 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((t, i) => (
            <tr key={t.id} style={{
              borderBottom: '1px solid var(--border)',
              background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
              transition: 'background .15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
              onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)'}
            >
              <td style={{ padding: '12px 14px', color: 'var(--text2)', fontSize: 13 }}>{fmtDate(t.date)}</td>
              <td style={{ padding: '12px 14px', fontWeight: 500 }}>{t.description}</td>
              <td style={{ padding: '12px 14px' }}><span style={badge(t.category)}>{t.category}</span></td>
              <td style={{ padding: '12px 14px' }}>
                <span style={{ color: t.type === 'credit' ? 'var(--green)' : 'var(--red)', fontSize: 13, textTransform: 'capitalize' }}>
                  {t.type}
                </span>
              </td>
              <td style={{ padding: '12px 14px', fontWeight: 600, color: t.type === 'credit' ? 'var(--green)' : 'var(--red)', textAlign: 'right' }}>
                {t.type === 'credit' ? '+' : '-'}{fmt(Math.abs(t.amount))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}