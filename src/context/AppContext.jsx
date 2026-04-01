import React, { createContext, useContext, useState } from 'react'
import { mockTransactions, ROLES } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(mockTransactions)
  const [role, setRole] = useState(ROLES[0])
  const [activePage, setActivePage] = useState('dashboard')

  const addTransaction = (tx) => {
    setTransactions(prev => [{ ...tx, id: Date.now() }, ...prev])
  }

  const canEdit = role === 'Admin' || role === 'Accountant'

  return (
    <AppContext.Provider value={{ transactions, addTransaction, role, setRole, activePage, setActivePage, canEdit }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)