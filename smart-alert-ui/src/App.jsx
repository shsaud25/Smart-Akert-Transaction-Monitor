import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [accounts, setAccounts] = useState([])

  useEffect(() => {
    axios.get('http://localhost:8080/api/accounts')
      .then(res => setAccounts(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 border-r border-slate-700 p-6">
        <h1 className="text-xl font-bold text-blue-400 mb-8">Smart Alert Transaction Monitor</h1>
        <nav className="space-y-4">
          <div className="text-slate-400 hover:text-white cursor-pointer font-medium">Dashboard</div>
          <div className="text-slate-400 hover:text-white cursor-pointer font-medium">Alerts (3)</div>
          <div className="text-slate-400 hover:text-white cursor-pointer font-medium">Investigators</div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <header className="mb-8">
          <h2 className="text-3xl font-bold">Account Monitoring</h2>
          <p className="text-slate-400">Reviewing {accounts.length} active customer profiles</p>
        </header>

        {/* Account Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.map(acc => (
            <div key={acc.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-blue-500 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg">{acc.ownerName}</h3>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  acc.riskLevel === 'High' ? 'bg-red-900 text-red-200' : 'bg-green-900 text-green-200'
                }`}>
                  {acc.riskLevel.toUpperCase()} RISK
                </span>
              </div>
              <div className="text-2xl font-mono text-blue-300 mb-2">${acc.balance}</div>
              <div className="text-sm text-slate-400 italic">{acc.accountType} Account</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App