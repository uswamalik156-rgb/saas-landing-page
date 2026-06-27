const METRICS = [
  { label: "Total Users", value: "12,450", change: "+12%", up: true, icon: "👥" },
  { label: "Monthly Revenue", value: "$48,200", change: "+8%", up: true, icon: "💰" },
  { label: "Active Sessions", value: "234", change: "-3%", up: false, icon: "📡" },
  { label: "Growth Rate", value: "+24%", change: "+5%", up: true, icon: "📈" },
];

const ACTIVITY = [
  { user: "Sarah Chen", action: "Upgraded to Pro plan", time: "2 min ago", avatar: "S", color: "bg-indigo-500" },
  { user: "Marcus Reid", action: "Completed onboarding", time: "14 min ago", avatar: "M", color: "bg-green-500" },
  { user: "Priya Sharma", action: "Connected Stripe", time: "1 hr ago", avatar: "P", color: "bg-purple-500" },
  { user: "James Okafor", action: "Exported analytics report", time: "3 hr ago", avatar: "J", color: "bg-orange-500" },
  { user: "Ali Hassan", action: "Invited 3 team members", time: "5 hr ago", avatar: "A", color: "bg-pink-500" },
];

const NAV = [
  { icon: "🏠", label: "Dashboard", active: true },
  { icon: "📊", label: "Analytics", active: false },
  { icon: "👥", label: "Users", active: false },
  { icon: "🔌", label: "Integrations", active: false },
  { icon: "⚙️", label: "Settings", active: false },
];

const BARS = [
  { day: "Mon", h: 45 }, { day: "Tue", h: 70 }, { day: "Wed", h: 55 },
  { day: "Thu", h: 80 }, { day: "Fri", h: 65 }, { day: "Sat", h: 40 },
  { day: "Sun", h: 90 },
];

export default function Dashboard({ onLogout }) {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">

      {/* Sidebar */}
      <aside className="w-60 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex-col hidden md:flex">
        <div className="h-16 flex items-center gap-2 px-5 border-b border-gray-100 dark:border-gray-800">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">StreamFlow</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map((n) => (
            <button key={n.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                n.active ? "bg-indigo-600 text-white" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}>
              <span>{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
              A
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Ahmed Khan</p>
              <p className="text-xs text-gray-400">Pro Plan</p>
            </div>
          </div>
          <button onClick={onLogout}
            className="text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
            ← Back to landing page
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-y-auto">

        {/* Top bar */}
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between px-6 flex-shrink-0">
          <div>
            <h1 className="font-semibold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-xs text-gray-400">Welcome back, Ahmed 👋</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
            A
          </div>
        </header>

        <main className="p-6 space-y-6">

          {/* Metric Cards */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-gray-500 dark:text-gray-400">{m.label}</p>
                  <span className="text-xl">{m.icon}</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{m.value}</p>
                <p className={`text-xs font-medium ${m.up ? "text-green-600" : "text-red-500"}`}>
                  {m.change} vs last month
                </p>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-6">Weekly Revenue</h3>
            <div className="flex items-end gap-3 h-36">
              {BARS.map((b) => (
                <div key={b.day} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="w-full rounded-t-lg bg-indigo-500 dark:bg-indigo-600 transition-all"
                    style={{ height: `${b.h}%` }} />
                  <span className="text-xs text-gray-400">{b.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Recent Activity</h3>
            </div>
            <div className="divide-y divide-gray-50 dark:divide-gray-800">
              {ACTIVITY.map((a, i) => (
                <div key={i} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <div className={`w-9 h-9 rounded-full ${a.color} flex items-center justify-center text-white text-sm font-semibold flex-shrink-0`}>
                    {a.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{a.user}</p>
                    <p className="text-xs text-gray-400">{a.action}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>

    </div>
  );
}