"use client";

import { useState } from "react";
import { Flow, Exercise } from "@/lib/types";
import {
  ArrowLeft,
  Save,
  FileDown,
  Trash2,
  Pencil,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Plus,
} from "lucide-react";

interface FlowDisplayProps {
  flow: Flow;
  onUpdate: (flow: Flow) => void;
  onBack: () => void;
}

export default function FlowDisplay({ flow, onUpdate, onBack }: FlowDisplayProps) {
  const [saved, setSaved] = useState(false);
  const [editingExercise, setEditingExercise] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Exercise>>({});
  const [flowName, setFlowName] = useState(flow.name);
  const [editingName, setEditingName] = useState(false);
  const [addingToSection, setAddingToSection] = useState<number | null>(null);
  const [newExercise, setNewExercise] = useState({
    name: "",
    duration: "",
    reps: "",
    sides: "both" as "both" | "left-right",
    cues: "",
  });

  const saveFlow = () => {
    const updatedFlow = { ...flow, name: flowName };
    const stored = JSON.parse(localStorage.getItem("createaflow-saved") || "[]");
    const existing = stored.findIndex((f: Flow) => f.id === updatedFlow.id);
    if (existing >= 0) {
      stored[existing] = updatedFlow;
    } else {
      stored.push(updatedFlow);
    }
    localStorage.setItem("createaflow-saved", JSON.stringify(stored));
    onUpdate(updatedFlow);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const exportPDF = () => {
    window.print();
  };

  const deleteExercise = (sectionIdx: number, exerciseIdx: number) => {
    const newSections = [...flow.sections];
    newSections[sectionIdx] = {
      ...newSections[sectionIdx],
      exercises: newSections[sectionIdx].exercises.filter(
        (_, i) => i !== exerciseIdx
      ),
    };
    onUpdate({ ...flow, sections: newSections });
  };

  const moveExercise = (
    sectionIdx: number,
    exerciseIdx: number,
    direction: "up" | "down"
  ) => {
    const newSections = [...flow.sections];
    const exercises = [...newSections[sectionIdx].exercises];
    const targetIdx = direction === "up" ? exerciseIdx - 1 : exerciseIdx + 1;
    if (targetIdx < 0 || targetIdx >= exercises.length) return;
    [exercises[exerciseIdx], exercises[targetIdx]] = [
      exercises[targetIdx],
      exercises[exerciseIdx],
    ];
    newSections[sectionIdx] = { ...newSections[sectionIdx], exercises };
    onUpdate({ ...flow, sections: newSections });
  };

  const startEdit = (exercise: Exercise) => {
    setEditingExercise(exercise.id);
    setEditValues({
      name: exercise.name,
      duration: exercise.duration,
      reps: exercise.reps,
      cues: exercise.cues,
    });
  };

  const saveEdit = (sectionIdx: number, exerciseIdx: number) => {
    const newSections = [...flow.sections];
    const exercises = [...newSections[sectionIdx].exercises];
    exercises[exerciseIdx] = { ...exercises[exerciseIdx], ...editValues };
    newSections[sectionIdx] = { ...newSections[sectionIdx], exercises };
    onUpdate({ ...flow, sections: newSections });
    setEditingExercise(null);
    setEditValues({});
  };

  const addExercise = (sectionIdx: number) => {
    if (!newExercise.name.trim()) return;
    const newSections = [...flow.sections];
    const exercise: Exercise = {
      id: crypto.randomUUID(),
      name: newExercise.name.trim(),
      duration: newExercise.duration || "1 minute",
      reps: newExercise.reps || undefined,
      sides: newExercise.sides,
      cues: newExercise.cues || "",
    };
    newSections[sectionIdx] = {
      ...newSections[sectionIdx],
      exercises: [...newSections[sectionIdx].exercises, exercise],
    };
    onUpdate({ ...flow, sections: newSections });
    setAddingToSection(null);
    setNewExercise({ name: "", duration: "", reps: "", sides: "both", cues: "" });
  };

  const sectionColors: Record<string, string> = {
    "Warm-Up": "border-l-emerald-500",
    "Main Work": "border-l-accent",
    "Cool-Down": "border-l-sky-500",
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8 no-print">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex gap-3">
          <button
            onClick={saveFlow}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              saved
                ? "bg-emerald-100 text-emerald-700"
                : "bg-accent text-white hover:bg-amber-700"
            }`}
          >
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saved ? "Saved!" : "Save Flow"}
          </button>
          <button
            onClick={exportPDF}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border font-medium text-sm hover:bg-black/5 transition-colors"
          >
            <FileDown className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Flow Content */}
      <div className="bg-card-bg rounded-2xl border border-border p-8">
        {/* Flow Header */}
        <div className="mb-8 pb-6 border-b border-border">
          <div className="flex items-center gap-3 mb-2">
            {editingName ? (
              <div className="flex items-center gap-2 flex-1">
                <input
                  value={flowName}
                  onChange={(e) => setFlowName(e.target.value)}
                  className="font-display text-2xl font-bold flex-1 border-b-2 border-accent outline-none bg-transparent"
                  autoFocus
                />
                <button
                  onClick={() => setEditingName(false)}
                  className="text-accent no-print"
                >
                  <Check className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl font-bold">{flowName}</h2>
                <button
                  onClick={() => setEditingName(true)}
                  className="text-muted hover:text-accent no-print"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted">
            <span className="bg-accent-light text-accent px-3 py-1 rounded-full font-medium">
              {flow.classType === "mat" ? "Mat Pilates" : "Reformer Pilates"}
            </span>
            <span className="bg-accent-light text-accent px-3 py-1 rounded-full font-medium">
              {flow.focusArea.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              {flow.totalDuration} minutes
            </span>
            {flow.accessories.map((acc) => (
              <span
                key={acc}
                className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
              >
                {acc.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </span>
            ))}
          </div>
        </div>

        {/* Sections */}
        {flow.sections.map((section, sIdx) => (
          <div key={section.name} className="mb-8 last:mb-0">
            <div className="flex items-center gap-3 mb-4">
              <h3 className="font-display text-xl font-semibold">{section.name}</h3>
              <span className="text-sm text-muted">({section.duration} min)</span>
            </div>

            <div className="space-y-3">
              {section.exercises.map((exercise, eIdx) => (
                <div
                  key={exercise.id}
                  className={`border border-border rounded-xl p-4 border-l-4 ${
                    sectionColors[section.name] || "border-l-accent"
                  } hover:shadow-sm transition-shadow`}
                >
                  {editingExercise === exercise.id ? (
                    /* Edit Mode */
                    <div className="space-y-3">
                      <input
                        value={editValues.name || ""}
                        onChange={(e) =>
                          setEditValues((v) => ({ ...v, name: e.target.value }))
                        }
                        className="w-full font-semibold text-lg border-b border-border bg-transparent outline-none focus:border-accent"
                        placeholder="Exercise name"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          value={editValues.duration || ""}
                          onChange={(e) =>
                            setEditValues((v) => ({
                              ...v,
                              duration: e.target.value,
                            }))
                          }
                          className="p-2 border border-border rounded-lg bg-transparent outline-none focus:border-accent text-sm"
                          placeholder="Duration"
                        />
                        <input
                          value={editValues.reps || ""}
                          onChange={(e) =>
                            setEditValues((v) => ({ ...v, reps: e.target.value }))
                          }
                          className="p-2 border border-border rounded-lg bg-transparent outline-none focus:border-accent text-sm"
                          placeholder="Reps"
                        />
                      </div>
                      <textarea
                        value={editValues.cues || ""}
                        onChange={(e) =>
                          setEditValues((v) => ({ ...v, cues: e.target.value }))
                        }
                        className="w-full p-2 border border-border rounded-lg bg-transparent outline-none focus:border-accent text-sm resize-none h-20"
                        placeholder="Cues"
                      />
                      <div className="flex gap-2 no-print">
                        <button
                          onClick={() => saveEdit(sIdx, eIdx)}
                          className="px-3 py-1.5 bg-accent text-white rounded-lg text-sm font-medium"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingExercise(null)}
                          className="px-3 py-1.5 border border-border rounded-lg text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Display Mode */
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-semibold text-lg">
                              {exercise.name}
                            </h4>
                            {exercise.sides === "left-right" && (
                              <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">
                                L + R
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-3 text-sm text-muted mb-2">
                            {exercise.duration && (
                              <span>{exercise.duration}</span>
                            )}
                            {exercise.reps && <span>{exercise.reps}</span>}
                            {exercise.accessory && (
                              <span className="text-accent font-medium">
                                {exercise.accessory}
                              </span>
                            )}
                          </div>
                          {exercise.cues && (
                            <p className="text-sm text-muted leading-relaxed">
                              {exercise.cues}
                            </p>
                          )}
                          {exercise.progression && (
                            <p className="text-sm text-accent mt-1 italic">
                              Progression: {exercise.progression}
                            </p>
                          )}
                        </div>
                        {/* Action Buttons */}
                        <div className="flex items-center gap-1 ml-4 no-print">
                          <button
                            onClick={() => moveExercise(sIdx, eIdx, "up")}
                            className="p-1.5 text-muted hover:text-foreground rounded transition-colors"
                            title="Move up"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => moveExercise(sIdx, eIdx, "down")}
                            className="p-1.5 text-muted hover:text-foreground rounded transition-colors"
                            title="Move down"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => startEdit(exercise)}
                            className="p-1.5 text-muted hover:text-accent rounded transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteExercise(sIdx, eIdx)}
                            className="p-1.5 text-muted hover:text-red-500 rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Add Exercise */}
              {addingToSection === sIdx ? (
                <div className="border border-dashed border-accent rounded-xl p-4 space-y-3 no-print">
                  <input
                    value={newExercise.name}
                    onChange={(e) =>
                      setNewExercise((v) => ({ ...v, name: e.target.value }))
                    }
                    className="w-full font-semibold text-lg border-b border-border bg-transparent outline-none focus:border-accent"
                    placeholder="Exercise name"
                    autoFocus
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      value={newExercise.duration}
                      onChange={(e) =>
                        setNewExercise((v) => ({ ...v, duration: e.target.value }))
                      }
                      className="p-2 border border-border rounded-lg bg-transparent outline-none focus:border-accent text-sm"
                      placeholder="Duration (e.g. 2 minutes)"
                    />
                    <input
                      value={newExercise.reps}
                      onChange={(e) =>
                        setNewExercise((v) => ({ ...v, reps: e.target.value }))
                      }
                      className="p-2 border border-border rounded-lg bg-transparent outline-none focus:border-accent text-sm"
                      placeholder="Reps (e.g. 8-10)"
                    />
                    <select
                      value={newExercise.sides}
                      onChange={(e) =>
                        setNewExercise((v) => ({
                          ...v,
                          sides: e.target.value as "both" | "left-right",
                        }))
                      }
                      className="p-2 border border-border rounded-lg bg-transparent outline-none focus:border-accent text-sm"
                    >
                      <option value="both">Both sides</option>
                      <option value="left-right">Left + Right</option>
                    </select>
                  </div>
                  <textarea
                    value={newExercise.cues}
                    onChange={(e) =>
                      setNewExercise((v) => ({ ...v, cues: e.target.value }))
                    }
                    className="w-full p-2 border border-border rounded-lg bg-transparent outline-none focus:border-accent text-sm resize-none h-20"
                    placeholder="Teaching cues (optional)"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => addExercise(sIdx)}
                      className="px-4 py-1.5 bg-accent text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors"
                    >
                      Add Exercise
                    </button>
                    <button
                      onClick={() => {
                        setAddingToSection(null);
                        setNewExercise({ name: "", duration: "", reps: "", sides: "both", cues: "" });
                      }}
                      className="px-4 py-1.5 border border-border rounded-lg text-sm hover:bg-black/5 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setAddingToSection(sIdx)}
                  className="w-full border border-dashed border-border rounded-xl p-3 text-sm text-muted hover:text-accent hover:border-accent transition-colors flex items-center justify-center gap-2 no-print"
                >
                  <Plus className="w-4 h-4" />
                  Add Exercise
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
