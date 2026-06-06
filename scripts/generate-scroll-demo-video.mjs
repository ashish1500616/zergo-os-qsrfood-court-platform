import { spawn } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

const width = 1280;
const height = 720;
const fps = 24;
const seconds = 8;
const frames = fps * seconds;
const output = resolve("public/videos/zergo-os-scroll-demo.mp4");

function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function ease(value) {
  const t = clamp(value);
  return 1 - Math.pow(1 - t, 3);
}

function lerp(from, to, progress) {
  return from + (to - from) * progress;
}

function stepOpacity(progress, start, hold, end) {
  if (progress < start) return 0;
  if (progress <= hold) return ease((progress - start) / Math.max(0.001, hold - start));
  if (progress >= end) return 0;
  return 1 - ease((progress - hold) / Math.max(0.001, end - hold));
}

function svgText(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function bar(label, value, color, index, progress) {
  const fill = lerp(0.24, value, ease((progress - 0.16 - index * 0.07) / 0.36));
  return `
    <g transform="translate(0 ${index * 48})">
      <text x="0" y="12" class="label">${svgText(label)}</text>
      <rect x="104" y="2" width="302" height="12" rx="6" fill="#f4f4f5"/>
      <rect x="104" y="2" width="${302 * fill}" height="12" rx="6" fill="${color}"/>
    </g>`;
}

function queueRow(label, count, index) {
  return `
    <g transform="translate(0 ${index * 60})">
      <rect width="176" height="44" rx="12" fill="#fff" stroke="#e4e4e7"/>
      <text x="18" y="28" class="row-title">${svgText(label)}</text>
      <text x="132" y="28" class="mini-accent">${count} live</text>
    </g>`;
}

function card(x, y, label, value, color) {
  return `
    <g transform="translate(${x} ${y})">
      <rect width="162" height="104" rx="18" fill="#fafafa" stroke="#e4e4e7"/>
      <text x="18" y="33" class="label">${svgText(label)}</text>
      <text x="18" y="76" class="metric">${svgText(value)}</text>
      <circle cx="132" cy="30" r="7" fill="${color}"/>
    </g>`;
}

function frameSvg(frame) {
  const progress = frame / (frames - 1);
  const arrive = ease((progress - 0.04) / 0.2);
  const dashboardY = lerp(32, 0, arrive) - progress * 16;
  const dashboardScale = lerp(0.96, 1.02, ease(progress));
  const phoneX = lerp(84, -24, ease((progress - 0.12) / 0.58));
  const kitchenX = lerp(-84, 42, ease((progress - 0.26) / 0.54));
  const channelText = progress < 0.35
    ? ["CAPTURE", "All order channels enter one flow"]
    : progress < 0.68
      ? ["ROUTE", "Kitchen work is sequenced live"]
      : ["OPTIMIZE", "Operators see every location clearly"];

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="pageBg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="52%" stop-color="#f7fbf8"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#059669" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#059669" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#020617" flood-opacity="0.14"/>
    </filter>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#020617" flood-opacity="0.18"/>
    </filter>
    <style>
      text {
        font-family: Inter, "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        fill: #0a0a0b;
      }
      .eyebrow { font-size: 15px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; fill: #059669; }
      .title { font-size: 34px; font-weight: 800; letter-spacing: -0.02em; }
      .subtitle { font-size: 17px; font-weight: 500; fill: #71717a; }
      .label { font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; fill: #71717a; }
      .metric { font-size: 34px; font-weight: 850; letter-spacing: -0.04em; }
      .row-title { font-size: 17px; font-weight: 750; }
      .mini-accent { font-size: 12px; font-weight: 800; fill: #059669; }
      .chapter { font-size: 30px; font-weight: 850; letter-spacing: -0.02em; fill: #059669; }
      .chapter-copy { font-size: 16px; font-weight: 600; fill: #71717a; }
      .device-title { font-size: 24px; font-weight: 850; letter-spacing: -0.03em; }
      .device-accent { font-size: 24px; font-weight: 850; letter-spacing: -0.03em; fill: #059669; }
    </style>
  </defs>

  <rect width="1280" height="720" fill="url(#pageBg)"/>
  <circle cx="${110 + progress * 70}" cy="82" r="92" fill="url(#glow)"/>
  <circle cx="${720 - progress * 50}" cy="90" r="92" fill="url(#glow)"/>
  <circle cx="${1080 + Math.sin(progress * Math.PI) * 80}" cy="438" r="130" fill="url(#glow)"/>

  <g opacity="${arrive}" transform="translate(245 ${96 + dashboardY}) scale(${dashboardScale})" filter="url(#shadow)">
    <rect width="790" height="510" rx="26" fill="#fff" stroke="#e4e4e7"/>
    <rect y="64" width="790" height="1" fill="#e4e4e7"/>
    <circle cx="36" cy="32" r="8" fill="#e4e4e7"/>
    <circle cx="62" cy="32" r="8" fill="#e4e4e7"/>
    <circle cx="88" cy="32" r="8" fill="#e4e4e7"/>
    <text x="560" y="38" class="label">Zergo OS live floor</text>

    <text x="42" y="118" class="title">Unified operations</text>
    <text x="42" y="150" class="subtitle">Orders route from every channel into one kitchen flow</text>

    ${card(42, 188, "Orders", "1,284", "#059669")}
    ${card(222, 188, "Wait", "4.2m", "#f59e0b")}
    ${card(402, 188, "Lift", "+18%", "#2563eb")}

    <g transform="translate(42 350)">
      ${bar("Kiosk", 0.88, "#059669", 0, progress)}
      ${bar("Mobile", 0.74, "#2563eb", 1, progress)}
      ${bar("POS", 0.82, "#f59e0b", 2, progress)}
    </g>

    <g transform="translate(584 188)">
      <rect width="170" height="280" rx="22" fill="#fafafa" stroke="#e4e4e7"/>
      <text x="24" y="44" class="label">Kitchen queue</text>
      <g transform="translate(22 78)">
        ${queueRow("Grill", 5, 0)}
        ${queueRow("Assembly", 8, 1)}
        ${queueRow("Pickup", 3, 2)}
      </g>
    </g>
  </g>

  <g opacity="${ease((progress - 0.28) / 0.24)}" transform="translate(${54 + kitchenX} 148)" filter="url(#softShadow)">
    <rect width="184" height="132" rx="24" fill="#111827"/>
    <text x="36" y="58" class="title" fill="#fff" style="fill:#fff">KDS</text>
    <text x="36" y="94" class="mini-accent" style="font-size:18px;fill:#dcfce7">Synced</text>
  </g>

  <g opacity="${ease((progress - 0.12) / 0.24)}" transform="translate(${898 + phoneX} 390)" filter="url(#softShadow)">
    <rect width="152" height="230" rx="28" fill="#fff" stroke="#e4e4e7"/>
    <rect x="24" y="24" width="104" height="176" rx="20" fill="#f4f4f5"/>
    <text x="44" y="78" class="device-title">Mobile</text>
    <text x="44" y="113" class="device-accent">Order</text>
    <rect x="42" y="146" width="68" height="18" rx="9" fill="#059669"/>
  </g>

  <g transform="translate(70 594)">
    <rect width="430" height="74" rx="22" fill="#fff" stroke="#e4e4e7" opacity="0.94"/>
    <text x="26" y="36" class="chapter">${svgText(channelText[0])}</text>
    <text x="26" y="58" class="chapter-copy">${svgText(channelText[1])}</text>
  </g>

  <rect x="532" y="630" width="676" height="10" rx="5" fill="#e5e7eb"/>
  <rect x="532" y="630" width="${676 * progress}" height="10" rx="5" fill="#059669"/>
</svg>`;
}

async function run(command, args, options = {}) {
  const child = spawn(command, args, { stdio: "inherit", ...options });
  const exitCode = await new Promise((resolve) => child.on("close", resolve));
  if (exitCode !== 0) {
    throw new Error(`${command} exited with code ${exitCode}`);
  }
}

await mkdir(dirname(output), { recursive: true });
const frameDir = await mkdtemp(join(tmpdir(), "zergo-scroll-video-"));

try {
  for (let frame = 0; frame < frames; frame += 1) {
    const number = String(frame).padStart(4, "0");
    const svgPath = join(frameDir, `frame-${number}.svg`);
    const pngPath = join(frameDir, `frame-${number}.png`);
    await writeFile(svgPath, frameSvg(frame), "utf8");
    await run("rsvg-convert", ["--width", String(width), "--height", String(height), "--format", "png", "--output", pngPath, svgPath], {
      stdio: frame % 24 === 0 ? "inherit" : "ignore",
    });
  }

  await run("ffmpeg", [
    "-y",
    "-framerate",
    String(fps),
    "-i",
    join(frameDir, "frame-%04d.png"),
    "-an",
    "-c:v",
    "libx264",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    output,
  ]);
} finally {
  await rm(frameDir, { recursive: true, force: true });
}

console.log(`Wrote ${output}`);
