export const ROLES = ['Admin', 'Viewer', 'Accountant']

export const mockTransactions = [
  { id: 1,  date: '2024-03-01', description: 'Salary Credit',        category: 'Income',      amount:  5200, type: 'credit' },
  { id: 2,  date: '2024-03-02', description: 'AWS Services',          category: 'Technology',  amount:  -340, type: 'debit'  },
  { id: 3,  date: '2024-03-03', description: 'Office Rent',           category: 'Operations',  amount: -1800, type: 'debit'  },
  { id: 4,  date: '2024-03-04', description: 'Freelance Payment',     category: 'Income',      amount:  1200, type: 'credit' },
  { id: 5,  date: '2024-03-05', description: 'Team Lunch',            category: 'Food',        amount:  -220, type: 'debit'  },
  { id: 6,  date: '2024-03-06', description: 'Software Licences',     category: 'Technology',  amount:  -490, type: 'debit'  },
  { id: 7,  date: '2024-03-08', description: 'Client Invoice #201',   category: 'Income',      amount:  3400, type: 'credit' },
  { id: 8,  date: '2024-03-10', description: 'Marketing Campaign',    category: 'Marketing',   amount:  -950, type: 'debit'  },
  { id: 9,  date: '2024-03-12', description: 'Utilities Bill',        category: 'Operations',  amount:  -310, type: 'debit'  },
  { id: 10, date: '2024-03-14', description: 'Conference Ticket',     category: 'Travel',      amount:  -680, type: 'debit'  },
  { id: 11, date: '2024-03-15', description: 'Salary Credit',        category: 'Income',      amount:  5200, type: 'credit' },
  { id: 12, date: '2024-03-17', description: 'Design Assets',        category: 'Technology',  amount:  -180, type: 'debit'  },
  { id: 13, date: '2024-03-19', description: 'Client Invoice #202',  category: 'Income',      amount:  2800, type: 'credit' },
  { id: 14, date: '2024-03-20', description: 'Office Supplies',      category: 'Operations',  amount:  -145, type: 'debit'  },
  { id: 15, date: '2024-03-22', description: 'Flight Booking',       category: 'Travel',      amount:  -870, type: 'debit'  },
  { id: 16, date: '2024-03-24', description: 'Consulting Fee',       category: 'Income',      amount:  1500, type: 'credit' },
  { id: 17, date: '2024-03-25', description: 'Team Dinner',          category: 'Food',        amount:  -380, type: 'debit'  },
  { id: 18, date: '2024-03-27', description: 'SEO Tools',            category: 'Marketing',   amount:  -120, type: 'debit'  },
  { id: 19, date: '2024-03-28', description: 'Client Invoice #203',  category: 'Income',      amount:  4100, type: 'credit' },
  { id: 20, date: '2024-03-30', description: 'Internet & Phone',     category: 'Operations',  amount:  -290, type: 'debit'  },
]

export const balanceTrend = [
  { month: 'Oct', balance: 18400 },
  { month: 'Nov', balance: 21200 },
  { month: 'Dec', balance: 19800 },
  { month: 'Jan', balance: 23500 },
  { month: 'Feb', balance: 26100 },
  { month: 'Mar', balance: 29467 },
]

export const spendingByCategory = [
  { name: 'Operations', value: 2545 },
  { name: 'Technology',  value: 1010 },
  { name: 'Marketing',   value: 1070 },
  { name: 'Travel',      value: 1550 },
  { name: 'Food',        value:  600 },
]

export const CATEGORIES = ['Income', 'Technology', 'Operations', 'Food', 'Marketing', 'Travel']