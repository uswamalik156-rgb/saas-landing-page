import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);

  const go = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  if (page === "onboarding")
    return (
      <div className={darkMode ? "dark" : ""}>
        <Onboarding
          onComplete={() => go("dashboard")}
          onBack={() => go("home")}
        />
      </div>
    );

  if (page === "dashboard")
    return (
      <div className={darkMode ? "dark" : ""}>
        <Dashboard onLogout={() => go("home")} />
      </div>
    );

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300">
        <Navbar
          onStart={() => go("onboarding")}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
        <Hero onStart={() => go("onboarding")} />
        <Features />
        <Pricing onStart={() => go("onboarding")} />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}