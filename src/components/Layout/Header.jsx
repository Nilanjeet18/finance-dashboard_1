import React from 'react'
import RoleSwitcher from '../UI/RoleSwitcher'
import { useApp } from '../../context/AppContext'

const titles = { dashboard: 'Dashboard', transactions: 'Transactions', insights: 'Insights' }

export default function Header() {
  const { activePage } = useApp()
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 5,
      background: 'rgba(13,15,20,0.85)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 32px',
    }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 400 }}>
        {titles[activePage]}
      </h1>
      <RoleSwitcher />
    </header>
  )
}