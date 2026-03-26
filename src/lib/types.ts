export type ClassType = "mat" | "reformer";

export type FocusArea =
  | "lower-body"
  | "upper-body"
  | "full-body"
  | "strength"
  | "stretch"
  | "core"
  | "balance";

export type Accessory =
  | "pilates-ring"
  | "pilates-ball"
  | "pilates-pole"
  | "weighted-ball"
  | "dumbbells-2kg"
  | "dumbbells-4kg"
  | "dumbbells-6kg"
  | "dumbbells-8kg"
  | "dumbbells-10kg";

export interface Exercise {
  id: string;
  name: string;
  duration: string;
  reps?: string;
  sides?: "both" | "left-right";
  accessory?: string;
  cues: string;
  progression?: string;
}

export interface FlowSection {
  name: string;
  duration: number;
  exercises: Exercise[];
}

export interface Flow {
  id: string;
  name: string;
  classType: ClassType;
  focusArea: FocusArea;
  accessories: Accessory[];
  totalDuration: number;
  sections: FlowSection[];
  createdAt: string;
}

export interface FlowFormData {
  classType: ClassType;
  focusArea: FocusArea;
  accessories: Accessory[];
  totalDuration: number;
  customExercises: string;
}
