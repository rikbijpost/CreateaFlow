import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { FlowFormData, Flow, FlowSection } from "@/lib/types";
import { ACCESSORIES } from "@/lib/constants";
import { buildExerciseListForPrompt } from "@/lib/exercises";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function getAccessoryLabel(id: string): string {
  return (
    ACCESSORIES.find((a) => a.id === id)?.label ||
    id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

export async function POST(request: NextRequest) {
  try {
    const formData: FlowFormData = await request.json();

    const warmUpDuration = Math.round(formData.totalDuration * 0.1);
    const coolDownDuration = Math.round(formData.totalDuration * 0.1);
    const mainWorkDuration =
      formData.totalDuration - warmUpDuration - coolDownDuration;

    const accessoryNames = formData.accessories.map(getAccessoryLabel);

    const exerciseList = buildExerciseListForPrompt(
      formData.classType,
      formData.focusArea,
      accessoryNames
    );

    const prompt = `You are an expert Pilates instructor. Create a detailed ${formData.classType === "mat" ? "Mat Pilates" : "Reformer Pilates"} class flow.

CLASS DETAILS:
- Type: ${formData.classType === "mat" ? "Mat Pilates" : "Reformer Pilates"}
- Focus: ${formData.focusArea.replace("-", " ")}
- Total Duration: ${formData.totalDuration} minutes
- Warm-Up: ${warmUpDuration} minutes
- Main Work: ${mainWorkDuration} minutes
- Cool-Down: ${coolDownDuration} minutes
${accessoryNames.length > 0 ? `- Accessories available: ${accessoryNames.join(", ")}` : "- No accessories"}
${formData.customExercises ? `- The instructor wants to include these exercises: ${formData.customExercises}. Incorporate them naturally into the flow.` : ""}

EXERCISE DATABASE — You MUST select exercises from this curated list. Do NOT invent exercises or use exercises from other disciplines (no wall squats, no burpees, no yoga poses, etc.). Only use authentic Pilates exercises from the list below:

${exerciseList}

IMPORTANT GUIDELINES:
- ONLY use exercises from the database above. If the instructor provided custom exercises, those may also be included.
- Prioritize exercises that match the focus area: "${formData.focusArea.replace("-", " ")}"
- Create smooth transitions between exercises (progressions)
- For each exercise, include practical teaching cues that a Pilates instructor would give
- When an exercise is marked [L/R] in the database, set sides to "left-right" so the instructor knows to do both sides
- Include a progression suggestion for exercises where applicable (how to make it harder or flow into the next movement)
${accessoryNames.length > 0 ? `- Incorporate the selected accessories (${accessoryNames.join(", ")}) naturally — use exercises marked with those accessories in the database` : "- Since no accessories are selected, avoid exercises that require accessories"}
- Ensure the flow matches the focus area
${formData.classType === "reformer" ? "- Include spring settings as noted in the database for each exercise" : ""}
- Use the exact exercise names from the database

Respond ONLY with valid JSON in this exact format (no markdown, no code blocks, just pure JSON):
{
  "sections": [
    {
      "name": "Warm-Up",
      "duration": ${warmUpDuration},
      "exercises": [
        {
          "name": "Exercise Name",
          "duration": "2 minutes",
          "reps": "8-10 reps",
          "sides": "both" or "left-right",
          "accessory": "accessory name or null",
          "cues": "Key teaching cues for this exercise",
          "progression": "How to progress or transition to next exercise"
        }
      ]
    },
    {
      "name": "Main Work",
      "duration": ${mainWorkDuration},
      "exercises": [...]
    },
    {
      "name": "Cool-Down",
      "duration": ${coolDownDuration},
      "exercises": [...]
    }
  ]
}`;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response type");
    }

    let parsed;
    try {
      parsed = JSON.parse(content.text);
    } catch {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("Could not parse AI response");
      }
    }

    const focusLabel = formData.focusArea
      .replace("-", " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    const classLabel =
      formData.classType === "mat" ? "Mat Pilates" : "Reformer Pilates";

    const flow: Flow = {
      id: crypto.randomUUID(),
      name: `${classLabel} - ${focusLabel} (${formData.totalDuration}min)`,
      classType: formData.classType,
      focusArea: formData.focusArea,
      accessories: formData.accessories,
      totalDuration: formData.totalDuration,
      sections: parsed.sections.map((section: FlowSection) => ({
        ...section,
        exercises: section.exercises.map((ex) => ({
          ...ex,
          id: crypto.randomUUID(),
        })),
      })),
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(flow);
  } catch (error) {
    console.error("Flow generation error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate flow. Please check your API key.",
      },
      { status: 500 }
    );
  }
}
