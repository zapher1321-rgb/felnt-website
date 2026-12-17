import React, { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CompanyView from "./pages/CompanyView";
import ProductsView from "./pages/ProductsView";
import FlightRecorderView from "./pages/FlightRecorderView";
import SocialSyncView from "./pages/SocialSyncView";
import Waitlist from "./components/Waitlist";

const TABS = ["company", "products", "flight-recorder", "socialsync"];

function tabFromHash() {
  const hash = window.location.hash.replace("#", "");
  return TABS.includes(hash) ? hash : "company";
}

/* Returns "light" for roughly 06:00–18:00 local time, "dark" otherwise. */
function themeFromTime() {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

function loadTheme() {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("felnt-theme");
  if (stored === "light" || stored === "dark") return stored;
  return themeFromTime();
}

export default function App() {
  const [theme, setTheme] = useState(loadTheme);
  const [activeTab, setActiveTab] = useState(tabFromHash);

  // Apply the theme to the <html> element so CSS variables respond.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Keep the address bar and the back button in step with the page shown.
  useEffect(() => {
    const onHashChange = () => setActiveTab(tabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Re-check the time-based theme when the day boundary is crossed.
  useEffect(() => {
    const stored = localStorage.getItem("felnt-theme");
    if (stored) return; // user override is in force
    const check = () => setTheme(themeFromTime());
    // Check once a minute.
    const timer = setInterval(check, 60000);
    return () => clearInterval(timer);
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("felnt-theme", next);
  }

  function clearThemeOverride() {
    localStorage.removeItem("felnt-theme");
    setTheme(themeFromTime());
  }

  function navigate(tab) {
    if (tab === activeTab) {
      window.scrollTo({ top: 0 });
      return;
    }
    window.location.hash = tab;
    window.scrollTo({ top: 0 });
  }

  function renderPage() {
    switch (activeTab) {
      case "products":
        return <ProductsView onNavigate={navigate} />;
      case "flight-recorder":
        return <FlightRecorderView onNavigate={navigate} />;
      case "socialsync":
        return <SocialSyncView onNavigate={navigate} />;
      case "company":
      default:
        return <CompanyView onNavigate={navigate} />;
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      {/* Ambient glowing blobs behind the page (Mercury Journal style). */}
      <div className="blob" />
      <div className="blob" />
      <div className="blob" />

      <Navbar
        activeTab={activeTab}
        onNavigate={navigate}
        theme={theme}
        toggleTheme={toggleTheme}
        clearThemeOverride={clearThemeOverride}
      />
      <div className="flex-1 pt-12">{renderPage()}</div>
      <Footer onNavigate={navigate} />
    </div>
  );
}