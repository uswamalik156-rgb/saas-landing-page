export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-400 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="font-semibold text-white text-lg">StreamFlow</span>
            </div>
            <p className="text-sm leading-relaxed">The all-in-one platform for growing SaaS companies.</p>
          </div>
          {[
            { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "GDPR"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="text-sm hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">© {new Date().getFullYear()} StreamFlow, Inc. All rights reserved.</p>
          <div className="flex gap-4 text-lg">
            {["🐦", "💼", "📘", "🐙"].map((icon, i) => (
              <a key={i} href="#" className="hover:text-white transition-colors">{icon}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}