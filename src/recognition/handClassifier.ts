import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

export function classifyHand(_landmarks: NormalizedLandmark[]): string {
  return "?";
}
