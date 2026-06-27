const FEATURES = [
  { icon: "📊", title: "Real-time Analytics", desc: "Track every metric. Live dashboards update as your users interact with your product." },
  { icon: "🤖", title: "Smart Automation", desc: "Set up workflows on autopilot. From onboarding emails to churn alerts — done in minutes." },
  { icon: "🔒", title: "Enterprise Security", desc: "SOC2 certified, AES-256 encrypted. SSO, MFA, and role-based access built in." },
  { icon: "🔌", title: "100+ Integrations", desc: "Connect Slack, HubSpot, Stripe, Salesforce — no code needed." },
  { icon: "🌍", title: "Global CDN", desc: "Edge infrastructure in 30+ regions. Sub-100ms response times worldwide." },
  { icon: "📞", title: "24/7 Support", desc: "Real humans, average 3-minute response. We're here when you need us." },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Everything you need, nothing you don't
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            StreamFlow combines all the tools your team uses into one platform.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-indigo-200 dark:hover:border-indigo-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}