import React from 'react'
import { Search } from 'lucide-react'
import { CATEGORIES } from '../../data/mockData'

const inp = {
  background: 'var(--surface2)', border: '1px solid var(--border)',
  color: 'var(--text)', borderRadius: 9, padding: '8px 14px',
  fontSize: 13, outline: 'none', width: '100%',
}

export default function TransactionFilters({ search, setSearch, category, setCategory, type, setType }) {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
      <div style={{ position: 'relative', flex: '1 1 200px' }}>
        <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
        <input
          style={{ ...inp, paddingLeft: 34 }}
          placeholder="Search transactions…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <select style={{ ...inp, flex: '0 0 160px' }} value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>
      <select style={{ ...inp, flex: '0 0 130px' }} value={type} onChange={e => setType(e.target.value)}>
        <option value="">All Types</option>
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </select>
    </div>
  )
}