import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import TransactionFilters from '../components/Transactions/TransactionFilters'
import TransactionTable from '../components/Transactions/TransactionTable'
import AddTransactionModal from '../components/Transactions/AddTransactionModal'

export default function TransactionsPage() {
  const { transactions, canEdit } = useApp()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [type, setType] = useState('')
  const [modal, setModal] = useState(false)

  const filtered = transactions.filter(t => {
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase())
    const matchCat  = !category || t.category === category
    const matchType = !type || t.type === type
    return matchSearch && matchCat && matchType
  })

  return (
    <div className="page-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <p style={{ color: 'var(--text2)', fontSize: 13 }}>{filtered.length} transactions</p>
        {canEdit && (
          <button onClick={() => setModal(true)} style={{
            display: 'flex', alignItems: 'center', gap: 8, background: 'var(--accent)',
            color: '#0d0f14', borderRadius: 10, padding: '8px 16px', fontWeight: 600, fontSize: 13,
          }}>
            <Plus size={15} /> Add Transaction
          </button>
        )}
      </div>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
        <TransactionFilters search={search} setSearch={setSearch} category={category} setCategory={setCategory} type={type} setType={setType} />
        <TransactionTable transactions={filtered} />
      </div>
      {modal && <AddTransactionModal onClose={() => setModal(false)} />}
    </div>
  )
}