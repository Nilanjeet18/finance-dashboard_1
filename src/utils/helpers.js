export const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export const sumBy = (arr, key) => arr.reduce((acc, t) => acc + (t[key] || 0), 0)

export const calcSummary = (transactions) => {
  const income  = transactions.filter(t => t.type === 'credit').reduce((a, t) => a + t.amount, 0)
  const expense = transactions.filter(t => t.type === 'debit').reduce((a, t) => a + Math.abs(t.amount), 0)
  return { income, expense, net: income - expense }
}