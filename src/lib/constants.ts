import { Accessory, FocusArea } from "./types";

export const ACCESSORIES: { id: Accessory; label: string }[] = [
  { id: "pilates-ring", label: "Pilates Ring" },
  { id: "pilates-ball", label: "Pilates Ball" },
  { id: "pilates-pole", label: "Pilates Pole" },
  { id: "weighted-ball", label: "Weighted Ball (1kg)" },
  { id: "dumbbells-2kg", label: "Dumbbells 2kg" },
  { id: "dumbbells-4kg", label: "Dumbbells 4kg" },
  { id: "dumbbells-6kg", label: "Dumbbells 6kg" },
  { id: "dumbbells-8kg", label: "Dumbbells 8kg" },
  { id: "dumbbells-10kg", label: "Dumbbells 10kg" },
];

export const FOCUS_AREAS: { id: FocusArea; label: string }[] = [
  { id: "lower-body", label: "Lower Body" },
  { id: "upper-body", label: "Upper Body" },
  { id: "full-body", label: "Full Body" },
  { id: "strength", label: "Strength" },
  { id: "stretch", label: "Stretch" },
  { id: "core", label: "Core" },
  { id: "balance", label: "Balance" },
];

export const DURATION_OPTIONS = [30, 40, 45, 50, 55, 60];

export const DEFAULT_DURATION = 50;
