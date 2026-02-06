import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import CareerAssistantPage from "./pages/CareerAssistantPage";

function App() {
  const [view, setView] = useState("landing"); // 'landing' | 'app'

  const handleGetStarted = () => {
    setView("app");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {view === "landing" ? (
        <LandingPage onGetStarted={handleGetStarted} />
      ) : (
        <CareerAssistantPage onBackToLanding={() => setView("landing")} />
      )}
    </div>
  );
}

export default App;

