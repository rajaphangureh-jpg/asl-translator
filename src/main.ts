import './style.css'

import { createHandLandMarker } from "./vision/handTracker";
import { drawLandMarks } from "./vision/drawLandmarks";
import {classifyHand } from "./recognition/handClassifier";

const video = document.getElementById("webcam") as HTMLVideoElement;
const canvas = document.getElementById("overlay") as HTMLCanvasElement;
const output = document.getElementById("out") as HTMLParagraphElement;

async function setupCamera(): Promise<void>
{
  const stream = await navigator.mediaDevices.getUserMedia ({ video: { width: {ideal: 1280}, height: {ideal: 720}},
  audio: false
});
 video.srcObject = stream;

 await new Promise<void>((resolve) => {
  video.onloadedmetadata = () => resolve();
 });

 canvas.width=video.videoWidth;
 canvas.height=video.videoHeight;
}

let lastVideoTime=-1;

async function start(): Promise<void>
{
  await setupCamera();
  const handLandmarker = await createHandLandMarker();

  function loop(){
    if(video.readyState >=2 && video.currentTime !== lastVideoTime)
    {
      lastVideoTime = video.currentTime;

      const results = handLandmarker.detectForVideo(video, performance.now());
      const hands = results.landmarks;

      if (hands && hands.length >0) {
        drawLandMarks(canvas, hands)
        const sign = classifyHand(hands[0]);
        output.textContent = `Detected ${sign}`;
      }
      else
      {
        drawLandMarks(canvas, []);
        output.textContent = "No hands detected";
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

start().catch((err) => {
  console.error("Startup failed:", err);
  output.textContent = "Camera or model failed to load.";
});


