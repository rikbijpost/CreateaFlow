"use client";

import { useEffect, useState } from "react";
import { Flow } from "@/lib/types";
import { Trash2, Clock, Dumbbell } from "lucide-react";

interface SavedFlowsProps {
  onSelectFlow: (flow: Flow) => void;
}

export default function SavedFlows({ onSelectFlow }: SavedFlowsProps) {
  const [flows, setFlows] = useState<Flow[]>([]);

  useEffect(() => {
    const stored = JSON.parse(
      localStorage.getItem("createaflow-saved") || "[]"
    );
    setFlows(stored);
  }, []);

  const deleteFlow = (id: string) => {
    const updated = flows.filter((f) => f.id !== id);
    setFlows(updated);
    localStorage.setItem("createaflow-saved", JSON.stringify(updated));
  };

  if (flows.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center animate-fade-in">
        <h2 className="font-display text-3xl font-bold mb-4">Saved Flows</h2>
        <p className="text-muted text-lg">
          You haven&apos;t saved any flows yet. Create your first flow to get
          started!
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 animate-fade-in">
      <h2 className="font-display text-3xl font-bold mb-8">Saved Flows</h2>
      <div className="space-y-4">
        {flows.map((flow) => (
          <div
            key={flow.id}
            className="bg-card-bg border border-border rounded-xl p-6 hover:shadow-lg hover:border-accent/30 transition-all cursor-pointer group"
            onClick={() => onSelectFlow(flow)}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">
                  {flow.name}
                </h3>
                <div className="flex flex-wrap gap-2 text-sm text-muted">
                  <span className="flex items-center gap-1">
                    <Dumbbell className="w-3.5 h-3.5" />
                    {flow.classType === "mat" ? "Mat" : "Reformer"}
                  </span>
                  <span>
                    {flow.focusArea
                      .replace("-", " ")
                      .replace(/\b\w/g, (c) => c.toUpperCase())}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {flow.totalDuration} min
                  </span>
                </div>
                <p className="text-xs text-muted mt-2">
                  Created {new Date(flow.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteFlow(flow.id);
                }}
                className="p-2 text-muted hover:text-red-500 rounded transition-colors"
                title="Delete flow"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
