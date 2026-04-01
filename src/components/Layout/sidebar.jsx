import React from 'react'
import { LayoutDashboard, ArrowLeftRight, Lightbulb } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const NAV = [
  { id: 'dashboard',    label: 'Dashboard',     Icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions',  Icon: ArrowLeftRight  },
  { id: 'insights',     label: 'Insights',      Icon: Lightbulb       },
]

const S = {
  sidebar: {
    width: 'var(--sidebar-w)', minHeight: '100vh', background: 'var(--surface)',
    borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
    padding: '28px 16px', gap: 6, position: 'fixed', top: 0, left: 0, zIndex: 10,
  },
  logo: {
    fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--accent)',
    marginBottom: 32, paddingLeft: 10,
  },
  nav: (active) => ({
    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
    borderRadius: 10, fontWeight: 500, fontSize: 14, transition: 'all .2s',
    background: active ? 'var(--accent)' : 'transparent',
    color: active ? '#0d0f14' : 'var(--text2)',
    cursor: 'pointer',
  }),
}

export default function Sidebar() {
  const { activePage, setActivePage } = useApp()
  return (
    <aside style={S.sidebar}>
      <div style={S.logo}>Finio</div>
      {NAV.map(({ id, label, Icon }) => (
        <button key={id} style={S.nav(activePage === id)} onClick={() => setActivePage(id)}>
          <Icon size={16} /> {label}
        </button>
      ))}
    </aside>
  )
}