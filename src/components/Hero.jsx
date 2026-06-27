export default function Hero({ onStart }) {
  return (
    <section className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm px-3 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
            Now in public beta — free to try
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-gray-900 dark:text-white mb-6">
            Manage your SaaS{" "}
            <span className="text-indigo-600 dark:text-indigo-400">smarter</span>,
            <br /> not harder.
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
            StreamFlow gives your team a unified platform for analytics,
            automation, and customer success — from startup to enterprise.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={onStart}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Start Free Trial →
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("features")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              See Features
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            No credit card required · Free forever plan
          </p>
        </div>

        {/* Right: Fake Dashboard Card */}
        <div className="hidden md:block">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-4 transform rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-100 dark:border-gray-700">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-md h-5 ml-2"></div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label: "Users", value: "12.4K", bg: "bg-indigo-50 dark:bg-indigo-900/30", text: "text-indigo-600 dark:text-indigo-400" },
                { label: "Revenue", value: "$48K", bg: "bg-green-50 dark:bg-green-900/30", text: "text-green-600 dark:text-green-400" },
                { label: "Growth", value: "+24%", bg: "bg-purple-50 dark:bg-purple-900/30", text: "text-purple-600 dark:text-purple-400" },
              ].map((m) => (
                <div key={m.label} className={`${m.bg} rounded-lg p-2.5`}>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{m.label}</p>
                  <p className={`text-lg font-bold ${m.text}`}>{m.value}</p>
                </div>
              ))}
            </div>
            <div className="h-24 flex items-end gap-1.5 px-1">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-indigo-200 dark:bg-indigo-800 rounded-t-sm"
                  style={{ height: `${h}%`, opacity: 0.5 + i * 0.04 }}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}