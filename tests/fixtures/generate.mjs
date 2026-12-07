import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  await page.setContent('<canvas width="160" height="100"></canvas>');
  const bytes = await page.evaluate(async () => {
    const canvas = document.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#e7f5f2";
    ctx.fillRect(0, 0, 160, 100);
    const stream = canvas.captureStream(0);
    const track = stream.getVideoTracks()[0];
    const recorder = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp8",
    });
    const chunks = [];
    const stopped = new Promise((resolve) => {
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = resolve;
    });
    recorder.start(100);
    for (let i = 0; i < 20; i++) {
      ctx.fillStyle = "#e7f5f2";
      ctx.fillRect(0, 0, 160, 100);
      ctx.fillStyle = "#008b7d";
      ctx.fillRect(10 + i * 5, 35, 25, 25);
      track.requestFrame();
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    recorder.stop();
    await stopped;
    track.stop();
    const blob = new Blob(chunks, { type: "video/webm" });
    const video = document.createElement("video");
    document.body.appendChild(video);
    const loaded = new Promise((resolve, reject) => {
      video.onloadeddata = resolve;
      video.onerror = () => reject(new Error(video.error?.message));
    });
    video.src = URL.createObjectURL(blob);
    await loaded;
    URL.revokeObjectURL(video.src);
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });
  await mkdir("tests/fixtures", { recursive: true });
  await writeFile("tests/fixtures/synthetic-motion.webm", Buffer.from(bytes));
  console.log(
    "Created and decoded synthetic video fixture:",
    bytes.length,
    "bytes",
  );
} finally {
  await browser.close();
}
