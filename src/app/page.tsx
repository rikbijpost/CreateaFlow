"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FlowCreator from "@/components/FlowCreator";
import FlowDisplay from "@/components/FlowDisplay";
import SavedFlows from "@/components/SavedFlows";
import { Flow } from "@/lib/types";

export default function Home() {
  const [currentFlow, setCurrentFlow] = useState<Flow | null>(null);
  const [view, setView] = useState<"home" | "create" | "saved">("home");

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        view={view}
        onNavigate={setView}
        onLogoClick={() => {
          setView("home");
          setCurrentFlow(null);
        }}
      />

      <main className="flex-1">
        {view === "home" && (
          <Hero
            onGetStarted={() => setView("create")}
            onViewSaved={() => setView("saved")}
          />
        )}

        {view === "create" && !currentFlow && (
          <FlowCreator onFlowGenerated={setCurrentFlow} />
        )}

        {view === "create" && currentFlow && (
          <FlowDisplay
            flow={currentFlow}
            onUpdate={setCurrentFlow}
            onBack={() => setCurrentFlow(null)}
          />
        )}

        {view === "saved" && (
          <SavedFlows
            onSelectFlow={(flow) => {
              setCurrentFlow(flow);
              setView("create");
            }}
          />
        )}
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted">
        <p>CreateAflow &mdash; Built for Pilates Instructors</p>
      </footer>
    </div>
  );
}
