import { useState } from "react";

const PLANS = [
  {
    name: "Free", monthly: 0, annual: 0,
    desc: "Perfect for getting started",
    features: ["Up to 3 team members", "Basic analytics", "5 automations", "Community support"],
    cta: "Get started free", highlighted: false,
  },
  {
    name: "Pro", monthly: 49, annual: 39,
    desc: "For growing teams",
    features: ["Unlimited members", "Advanced analytics", "Unlimited automations", "Priority support", "50+ integrations", "SSO & MFA"],
    cta: "Start free trial", highlighted: true,
  },
  {
    name: "Enterprise", monthly: 149, annual: 119,
    desc: "For large organizations",
    features: ["Everything in Pro", "Dedicated manager", "Custom SLA", "100+ integrations", "Audit logs", "Custom contracts"],
    cta: "Contact sales", highlighted: false,
  },
];

export default function Pricing({ onStart }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Simple, honest pricing
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">No hidden fees. Cancel anytime.</p>

          <div className="inline-flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all ${!annual ? "bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white" : "text-gray-500"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all ${annual ? "bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white" : "text-gray-500"}`}
            >
              Annual <span className="text-green-600 text-xs font-semibold ml-1">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl p-6 border transition-all ${
                p.highlighted
                  ? "border-indigo-500 bg-indigo-600 shadow-xl md:scale-105"
                  : "border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800"
              }`}
            >
              <p className={`text-sm mb-1 ${p.highlighted ? "text-indigo-200" : "text-gray-500 dark:text-gray-400"}`}>{p.desc}</p>
              <h3 className={`text-xl font-bold mb-2 ${p.highlighted ? "text-white" : "text-gray-900 dark:text-white"}`}>{p.name}</h3>
              <div className="mb-6">
                <span className={`text-4xl font-bold ${p.highlighted ? "text-white" : "text-gray-900 dark:text-white"}`}>
                  ${annual ? p.annual : p.monthly}
                </span>
                <span className={`text-sm ml-1 ${p.highlighted ? "text-indigo-200" : "text-gray-400"}`}>/month</span>
              </div>
              <ul className="space-y-2.5 mb-8">
                {p.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${p.highlighted ? "text-indigo-100" : "text-gray-600 dark:text-gray-300"}`}>
                    <span className={p.highlighted ? "text-indigo-200" : "text-indigo-500"}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={onStart}
                className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all ${
                  p.highlighted
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white"
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}