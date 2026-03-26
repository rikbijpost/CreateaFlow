"use client";

import { Dumbbell, Clock, Sparkles, BookOpen } from "lucide-react";

interface HeroProps {
  onGetStarted: () => void;
  onViewSaved: () => void;
}

export default function Hero({ onGetStarted, onViewSaved }: HeroProps) {
  return (
    <div className="animate-fade-in">
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Create Your Perfect
          <br />
          <span className="text-accent">Pilates Flow</span>
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Design professional Mat and Reformer Pilates class flows with AI.
          Choose your focus, select your accessories, and let CreateAflow build a
          structured, progressive class for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onGetStarted}
            className="px-8 py-3.5 bg-accent text-white rounded-lg font-medium text-lg hover:bg-amber-700 transition-colors shadow-lg shadow-accent/20"
          >
            Create a Flow
          </button>
          <button
            onClick={onViewSaved}
            className="px-8 py-3.5 border border-border rounded-lg font-medium text-lg text-foreground hover:bg-black/5 transition-colors"
          >
            View Saved Flows
          </button>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Sparkles,
              title: "AI-Powered",
              desc: "Generate complete class flows with intelligent exercise selection and progressions.",
            },
            {
              icon: Dumbbell,
              title: "Mat & Reformer",
              desc: "Create flows for both Mat Pilates and Reformer Pilates classes.",
            },
            {
              icon: Clock,
              title: "Flexible Duration",
              desc: "Default 50-minute classes with customizable timing for any schedule.",
            },
            {
              icon: BookOpen,
              title: "Save & Export",
              desc: "Save your flows and export them as PDF to bring to class.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-card-bg border border-border rounded-xl p-6 hover:shadow-lg hover:border-accent/30 transition-all"
            >
              <card.icon className="w-8 h-8 text-accent mb-4" />
              <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className="font-display text-3xl font-bold text-center mb-10">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Choose Your Class",
              desc: "Select Mat or Reformer, pick your focus area, and choose which accessories to use.",
            },
            {
              step: "2",
              title: "Generate with AI",
              desc: "Our AI creates a structured flow with warm-up, main work, and cool-down with smooth progressions.",
            },
            {
              step: "3",
              title: "Edit & Export",
              desc: "Fine-tune the flow to your liking, save it for later, or export it as a PDF.",
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
