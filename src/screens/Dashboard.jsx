import React from 'react'

function StatCard({title, value, className}){
  return (
    <div className={"p-4 rounded-lg bg-gradient-to-br from-white to-slate-50 shadow-sm border " + (className||"") }>
      <div className="text-sm text-muted">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
    </div>
  )
}

export default function Dashboard(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="md:col-span-3">
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Overview</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard title="Users" value="1,248" />
            <StatCard title="Revenue" value="$12,400" />
            <StatCard title="Active" value="89%" />
          </div>
          <div className="mt-6">
            <h4 className="text-lg font-medium mb-2">Recent activity</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li className="p-3 bg-white/50 rounded-md">Signed in from new device</li>
              <li className="p-3 bg-white/50 rounded-md">Subscription renewed</li>
            </ul>
          </div>
        </div>
      </div>

      <aside className="md:col-span-1">
        <div className="card">
          <h4 className="font-semibold mb-2">Account</h4>
          <p className="text-sm text-muted mb-4">Plan: Pro</p>
          <button onClick={() => { localStorage.removeItem('auth'); window.location.href = '/' }} className="w-full text-sm bg-red-500 text-white px-3 py-2 rounded-md">Sign out</button>
        </div>
      </aside>
    </div>
  )
}
