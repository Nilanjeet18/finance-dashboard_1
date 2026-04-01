import React from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { balanceTrend } from '../../data/mockData'
import { fmt } from '../../utils/helpers'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--surface2)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '10px 16px', fontSize: 13,
    }}>
      <p style={{ color: 'var(--text2)', marginBottom: 4 }}>{label}</p>
      <p style={{ color: 'var(--accent)', fontWeight: 600 }}>{fmt(payload[0].value)}</p>
    </div>
  )
}

export default function BalanceTrend() {
  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: '22px 24px',
    }}>
      <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 20 }}>Balance Trend</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={balanceTrend}>
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#c8f04a" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#c8f04a" stopOpacity={0}    />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="balance" stroke="#c8f04a" strokeWidth={2} fill="url(#grad)" dot={{ fill: '#c8f04a', r: 4 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}