import React from "react";
import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
// import { Navbar } from "./components/layout/Navbar"; ❌ removed
import { PageContainer } from "./components/layout/PageContainer";
import { AnimatedBackground } from "./components/ui/AnimatedBackground";
// import { FeedbackWidget } from "./components/ui/FeedbackWidget"; ❌ optional remove

// pages
import { Home } from "./pages/Home/Home";
import { Merge } from "./pages/Merge/Merge";
import { Split } from "./pages/Split/Split";

function App() {
  return (
    <div className="relative flex flex-col min-h-screen bg-black text-white overflow-x-hidden w-full">
      <AnimatedBackground />
      <div className="relative z-10 flex flex-col flex-grow w-full">

        {/* Navbar removed to prevent crash */}

        <PageContainer>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/merge" element={<Merge />} />
            <Route path="/split" element={<Split />} />
          </Routes>
        </PageContainer>

      </div>

      {/* Optional widgets removed */}
      <Analytics />
    </div>
  );
}

export default App;