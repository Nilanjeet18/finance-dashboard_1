import React from 'react'
import SummaryCards from '../components/Dashboard/SummaryCards'
import BalanceTrend from '../components/Dashboard/BalanceTrend'
import SpendingBreakdown from '../components/Dashboard/SpendingBreakdown'

export default function DashboardPage() {
  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SummaryCards />
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <BalanceTrend />
        <SpendingBreakdown />
      </div>
    </div>
  )
}