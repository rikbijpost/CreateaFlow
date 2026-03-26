"use client";

import { useState } from "react";
import { Flow, FlowFormData, ClassType, FocusArea, Accessory } from "@/lib/types";
import { ACCESSORIES, FOCUS_AREAS, DURATION_OPTIONS, DEFAULT_DURATION } from "@/lib/constants";
import { Loader2 } from "lucide-react";

interface FlowCreatorProps {
  onFlowGenerated: (flow: Flow) => void;
}

export default function FlowCreator({ onFlowGenerated }: FlowCreatorProps) {
  const [formData, setFormData] = useState<FlowFormData>({
    classType: "mat",
    focusArea: "full-body",
    accessories: [],
    totalDuration: DEFAULT_DURATION,
    customExercises: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleAccessory = (acc: Accessory) => {
    setFormData((prev) => ({
      ...prev,
      accessories: prev.accessories.includes(acc)
        ? prev.accessories.filter((a) => a !== acc)
        : [...prev.accessories, acc],
    }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate flow");
      }
      const flow: Flow = await res.json();
      onFlowGenerated(flow);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 animate-fade-in">
      <h2 className="font-display text-3xl font-bold mb-2">Create Your Flow</h2>
      <p className="text-muted mb-8">
        Configure your class and let AI generate a complete flow for you.
      </p>

      <div className="space-y-8">
        {/* Class Type */}
        <div>
          <label className="block text-sm font-semibold mb-3 uppercase tracking-wide text-muted">
            Class Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(["mat", "reformer"] as ClassType[]).map((type) => (
              <button
                key={type}
                onClick={() => setFormData((p) => ({ ...p, classType: type }))}
                className={`p-4 rounded-xl border-2 text-center font-medium transition-all ${
                  formData.classType === type
                    ? "border-accent bg-accent-light text-accent"
                    : "border-border bg-card-bg hover:border-accent/30"
                }`}
              >
                {type === "mat" ? "Mat Pilates" : "Reformer Pilates"}
              </button>
            ))}
          </div>
        </div>

        {/* Focus Area */}
        <div>
          <label className="block text-sm font-semibold mb-3 uppercase tracking-wide text-muted">
            Focus Area
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {FOCUS_AREAS.map((fa) => (
              <button
                key={fa.id}
                onClick={() =>
                  setFormData((p) => ({ ...p, focusArea: fa.id as FocusArea }))
                }
                className={`p-3 rounded-xl border-2 text-center text-sm font-medium transition-all ${
                  formData.focusArea === fa.id
                    ? "border-accent bg-accent-light text-accent"
                    : "border-border bg-card-bg hover:border-accent/30"
                }`}
              >
                {fa.label}
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-semibold mb-3 uppercase tracking-wide text-muted">
            Class Duration
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {DURATION_OPTIONS.map((d) => (
              <button
                key={d}
                onClick={() => setFormData((p) => ({ ...p, totalDuration: d }))}
                className={`p-3 rounded-xl border-2 text-center text-sm font-medium transition-all ${
                  formData.totalDuration === d
                    ? "border-accent bg-accent-light text-accent"
                    : "border-border bg-card-bg hover:border-accent/30"
                }`}
              >
                {d} min
              </button>
            ))}
          </div>
        </div>

        {/* Accessories */}
        <div>
          <label className="block text-sm font-semibold mb-3 uppercase tracking-wide text-muted">
            Accessories (optional)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ACCESSORIES.map((acc) => (
              <button
                key={acc.id}
                onClick={() => toggleAccessory(acc.id)}
                className={`p-3 rounded-xl border-2 text-center text-sm font-medium transition-all ${
                  formData.accessories.includes(acc.id)
                    ? "border-accent bg-accent-light text-accent"
                    : "border-border bg-card-bg hover:border-accent/30"
                }`}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Exercises */}
        <div>
          <label className="block text-sm font-semibold mb-3 uppercase tracking-wide text-muted">
            Custom Exercises (optional)
          </label>
          <p className="text-sm text-muted mb-2">
            Add any specific exercises you want included. The AI will incorporate
            them into the flow.
          </p>
          <textarea
            value={formData.customExercises}
            onChange={(e) =>
              setFormData((p) => ({ ...p, customExercises: e.target.value }))
            }
            placeholder="e.g. Hundred, Swan Dive, Side Kick Series..."
            className="w-full p-4 rounded-xl border-2 border-border bg-card-bg text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none resize-none h-24 transition-colors"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full py-4 bg-accent text-white rounded-xl font-semibold text-lg hover:bg-amber-700 transition-colors shadow-lg shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating your flow...
            </>
          ) : (
            "Generate Flow"
          )}
        </button>
      </div>
    </div>
  );
}
