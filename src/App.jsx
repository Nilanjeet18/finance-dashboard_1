import React from 'react'
import { AppProvider, useApp } from './context/AppContext'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import DashboardPage from './pages/DashboardPage'
import TransactionsPage from './pages/TransactionsPage'
import InsightsPage from './pages/InsightsPage'

function Main() {
  const { activePage } = useApp()
  const Page = { dashboard: DashboardPage, transactions: TransactionsPage, insights: InsightsPage }[activePage]
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ marginLeft: 'var(--sidebar-w)', flex: 1, minHeight: '100vh' }}>
        <Header />
        <main style={{ padding: '28px 32px' }}>
          <Page />
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return <AppProvider><Main /></AppProvider>
}