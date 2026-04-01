import React from 'react'
import { SearchX } from 'lucide-react'

export default function EmptyState({ message = 'No data found' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '60px 20px', gap: 12, color: 'var(--muted)',
    }}>
      <SearchX size={36} strokeWidth={1.2} />
      <p style={{ fontSize: 14 }}>{message}</p>
    </div>
  )
}