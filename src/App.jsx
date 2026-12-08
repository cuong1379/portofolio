import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React, { useState } from "react";
import "./index.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import Inbox from "./Pages/Inbox";
import AnimatedBackground from "./components/Background";
import Navbar from "./components/Navbar";
import WelcomeScreen from "./Pages/WelcomeScreen";
import { AnimatePresence } from "framer-motion";

const Footer = () => (
  <footer className="relative border-t border-cyan-300/10 py-6 text-center font-hud text-xs tracking-[0.3em] text-slate-500">
    © {new Date().getFullYear()} SHAWN · CLAUDE ENGINEER · ARC CORE ONLINE
  </footer>
);

const LandingPage = ({ showWelcome, setShowWelcome }) => (
  <>
    <AnimatePresence mode="wait">
      {showWelcome && <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />}
    </AnimatePresence>

    {!showWelcome && (
      <>
        <Navbar />
        <AnimatedBackground />
        <main>
          <Home />
          <About />
          <Projects />
          <Inbox />
        </main>
        <Footer />
      </>
    )}
  </>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage showWelcome={showWelcome} setShowWelcome={setShowWelcome} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
