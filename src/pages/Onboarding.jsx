import { useState } from "react";

const STEPS = [
  {
    title: "Create your account",
    subtitle: "Setup in under 2 minutes.",
    fields: [
      { name: "fullName", label: "Full Name", type: "text", placeholder: "Ahmed Khan" },
      { name: "email", label: "Email Address", type: "email", placeholder: "ahmed@company.com" },
      { name: "password", label: "Password", type: "password", placeholder: "Min 8 characters" },
    ],
  },
  {
    title: "Tell us about your company",
    subtitle: "We'll personalise your experience.",
    fields: [
      { name: "company", label: "Company Name", type: "text", placeholder: "Acme Corp" },
      { name: "role", label: "Your Role", type: "select", options: ["Founder / CEO", "CTO / Engineering", "Product Manager", "Marketing", "Sales", "Other"] },
      { name: "teamSize", label: "Team Size", type: "select", options: ["Just me", "2–10", "11–50", "51–200", "200+"] },
    ],
  },
  {
    title: "What's your main goal?",
    subtitle: "Pick your top reason for using StreamFlow.",
    fields: [
      { name: "goal", label: "Primary Goal", type: "select", options: ["Reduce churn", "Improve onboarding", "Track key metrics", "Automate workflows", "Other"] },
      { name: "hear", label: "How did you hear about us?", type: "select", options: ["Google", "Twitter / X", "LinkedIn", "Friend / Colleague", "Other"] },
    ],
  },
];

function validateStep(stepIdx, data) {
  const e = {};
  if (stepIdx === 0) {
    if (!data.fullName?.trim()) e.fullName = "Name is required";
    if (!data.email?.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Valid email chahiye";
    if (!data.password?.trim()) e.password = "Password is required";
    else if (data.password.length < 8) e.password = "Minimum 8 characters";
  }
  if (stepIdx === 1) {
    if (!data.company?.trim()) e.company = "Company name is required";
  }
  return e;
}

export default function Onboarding({ onComplete, onBack }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const change = (name, value) => {
    setData((d) => ({ ...d, [name]: value }));
    setErrors((e) => ({ ...e, [name]: "" }));
  };

  const handleNext = () => {
    const errs = validateStep(step, data);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (step < STEPS.length - 1) { setStep((s) => s + 1); setErrors({}); }
    else setDone(true);
  };

  if (done) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-950 dark:to-indigo-950 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">You're all set!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Welcome, <strong className="text-gray-700 dark:text-gray-300">{data.fullName}</strong>! Let's go to your dashboard.
          </p>
          <button onClick={onComplete}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-colors">
            Go to Dashboard →
          </button>
        </div>
      </div>
    );
  }

  const currentStep = STEPS[step];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-950 dark:to-indigo-950 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-lg">

        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">S</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">StreamFlow</span>
            </div>
            <span className="text-xs text-gray-400">Step {step + 1} of {STEPS.length}</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5">
            <div className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
          </div>
          <div className="flex gap-2 mt-3">
            {STEPS.map((_, i) => (
              <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= step ? "bg-indigo-600" : "bg-gray-200 dark:bg-gray-600"}`} />
            ))}
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{currentStep.title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{currentStep.subtitle}</p>
          <div className="space-y-4">
            {currentStep.fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{field.label}</label>
                {field.type === "select" ? (
                  <select value={data[field.name] || ""} onChange={(e) => change(field.name, e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select an option…</option>
                    {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={field.type} value={data[field.name] || ""} onChange={(e) => change(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${errors[field.name] ? "border-red-400" : "border-gray-200 dark:border-gray-600"}`} />
                )}
                {errors[field.name] && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button onClick={step === 0 ? onBack : () => setStep((s) => s - 1)}
            className="px-4 py-2.5 rounded-xl text-sm text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            ← {step === 0 ? "Back to site" : "Back"}
          </button>
          <button onClick={handleNext}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-sm font-medium transition-colors">
            {step === STEPS.length - 1 ? "Complete Setup 🎉" : "Continue →"}
          </button>
        </div>

      </div>
    </div>
  );
}