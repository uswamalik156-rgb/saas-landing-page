import { useState } from "react";

const FAQS = [
  { q: "Is there a free trial?", a: "Yes! All paid plans come with a 14-day free trial, no credit card required. Full access to Pro features during your trial." },
  { q: "Can I switch plans later?", a: "Absolutely. Upgrade or downgrade anytime. Upgrades are prorated; downgrades take effect at end of billing period." },
  { q: "Is my data secure?", a: "Yes. We are SOC2 Type II certified with AES-256 encryption. TLS 1.3 in transit. We never sell your data." },
  { q: "Do you offer a startup discount?", a: "Yes! Companies under 2 years old with fewer than 10 employees get 50% off Pro for 12 months. Contact us to apply." },
  { q: "What integrations do you support?", a: "100+ integrations including Stripe, HubSpot, Salesforce, Slack, Intercom, Zapier, Google Analytics, and more." },
  { q: "How does annual billing work?", a: "Annual billing is paid upfront for 12 months and saves you 20%. Cancel within 30 days for a full refund." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Can't find your answer? Reach out to our support team.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-gray-900 dark:text-white text-sm pr-4">{faq.q}</span>
                <span className={`text-indigo-500 transition-transform duration-200 flex-shrink-0 ${open === i ? "rotate-180" : ""}`}>▼</span>
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}