import React from 'react'
import { useApp } from '../../context/AppContext'
import { ROLES } from '../../data/mockData'

export default function RoleSwitcher() {
  const { role, setRole } = useApp()
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ color: 'var(--text2)', fontSize: 13 }}>Role:</span>
      <select
        value={role}
        onChange={e => setRole(e.target.value)}
        style={{
          background: 'var(--surface2)', border: '1px solid var(--border)',
          color: 'var(--text)', borderRadius: 8, padding: '6px 12px',
          fontSize: 13, outline: 'none', cursor: 'pointer',
        }}
      >
        {ROLES.map(r => <option key={r}>{r}</option>)}
      </select>
    </div>
  )
}