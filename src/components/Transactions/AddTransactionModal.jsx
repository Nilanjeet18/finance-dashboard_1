import React, { useState } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/mockData'

const inp = {
  background: 'var(--surface2)', border: '1px solid var(--border)',
  color: 'var(--text)', borderRadius: 9, padding: '9px 14px',
  fontSize: 13, outline: 'none', width: '100%',
}

export default function AddTransactionModal({ onClose }) {
  const { addTransaction } = useApp()
  const [form, setForm] = useState({ description: '', amount: '', category: CATEGORIES[0], type: 'credit', date: new Date().toISOString().split('T')[0] })
  const [error, setError] = useState('')

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = () => {
    if (!form.description.trim() || !form.amount) { setError('All fields are required.'); return }
    const amt = parseFloat(form.amount)
    if (isNaN(amt) || amt <= 0) { setError('Enter a valid positive amount.'); return }
    addTransaction({ ...form, amount: form.type === 'debit' ? -amt : amt })
    onClose()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 18,
        padding: 32, width: 420, display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20 }}>Add Transaction</h2>
          <button onClick={onClose} style={{ color: 'var(--muted)', display: 'flex' }}><X size={18} /></button>
        </div>

        {error && <p style={{ color: 'var(--red)', fontSize: 13, background: 'rgba(240,74,106,0.1)', padding: '8px 12px', borderRadius: 8 }}>{error}</p>}

        {[
          { label: 'Description', key: 'description', type: 'text', placeholder: 'e.g. Office Supplies' },
          { label: 'Amount (USD)', key: 'amount', type: 'number', placeholder: '0.00' },
          { label: 'Date', key: 'date', type: 'date' },
        ].map(f => (
          <div key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, color: 'var(--text2)' }}>{f.label}</label>
            <input style={inp} type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => set(f.key, e.target.value)} />
          </div>
        ))}

        <div style={{ display: 'flex', gap: 12 }}>
          {['category', 'type'].map(k => (
            <div key={k} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, color: 'var(--text2)', textTransform: 'capitalize' }}>{k}</label>
              <select style={inp} value={form[k]} onChange={e => set(k, e.target.value)}>
                {k === 'category' ? CATEGORIES.map(c => <option key={c}>{c}</option>) : ['credit', 'debit'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
          <button onClick={onClose} style={{ flex: 1, padding: '10px', borderRadius: 10, background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: 13 }}>Cancel</button>
          <button onClick={handleSubmit} style={{ flex: 1, padding: '10px', borderRadius: 10, background: 'var(--accent)', color: '#0d0f14', fontWeight: 600, fontSize: 13 }}>Add Transaction</button>
        </div>
      </div>
    </div>
  )
}