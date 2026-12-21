import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

export function drawLandMarks(
  canvas: HTMLCanvasElement,
  hands: NormalizedLandmark[][]
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff88";
  for (const hand of hands) {
    for (const pt of hand) {
      ctx.beginPath();
      ctx.arc(pt.x * canvas.width, pt.y * canvas.height, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
