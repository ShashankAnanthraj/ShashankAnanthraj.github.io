import QRCode from "qrcode";

import profileImg from "./assets/profile.jpg";
import { CONTACT, CARD_SUMMARY, EXPERIENCES } from "./data";

// Standard 3.5 × 2 in card. Laid out in 1050 × 600 units, drawn at 2× (600 dpi).
const W = 1050;
const H = 600;
const SCALE = 2;
const MARGIN = 60;
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

/** Draws one line, shrinking the font until it fits `maxWidth`. */
function fitText(ctx, text, x, y, { size, weight = 400, color, maxWidth }) {
  let px = size;
  do {
    ctx.font = `${weight} ${px}px ${FONT}`;
    px -= 1;
  } while (ctx.measureText(text).width > maxWidth && px > 12);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      ctx.fillText(line, x, y);
      y += lineHeight;
      line = word;
    } else {
      line = next;
    }
  }
  ctx.fillText(line, x, y);
}

async function renderBusinessCard() {
  const qrCanvas = document.createElement("canvas");
  const [photo] = await Promise.all([
    loadImage(profileImg),
    QRCode.toCanvas(qrCanvas, CONTACT.website, {
      width: 480,
      margin: 2,
      errorCorrectionLevel: "M",
      color: { dark: "#0f172a", light: "#ffffff" },
    }),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext("2d");
  ctx.scale(SCALE, SCALE);
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, W, H);
  const accent = ctx.createLinearGradient(0, 0, W, 0);
  accent.addColorStop(0, "#3b82f6");
  accent.addColorStop(1, "#22d3ee");
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W, 12);

  // Photo
  const r = 90;
  const cx = MARGIN + r;
  const cy = 155;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  // The photo is portrait; use the square at its top, which holds the face.
  ctx.drawImage(photo, 0, 0, photo.width, photo.width, cx - r, cy - r, r * 2, r * 2);
  ctx.restore();

  // Name and current role
  const job = EXPERIENCES.find((e) => e.current);
  const nameX = cx + r + 35;
  const nameW = W - MARGIN - nameX;
  fitText(ctx, CONTACT.name, nameX, 145, { size: 54, weight: 700, color: "#ffffff", maxWidth: nameW });
  fitText(ctx, job ? `${job.role} · ${job.company}` : CONTACT.title, nameX, 192, {
    size: 27, weight: 600, color: "#38bdf8", maxWidth: nameW,
  });

  // QR code
  const qr = 230;
  const qrX = W - MARGIN - qr;
  const qrY = 280;
  ctx.drawImage(qrCanvas, qrX, qrY, qr, qr);
  ctx.textAlign = "center";
  fitText(ctx, "Scan to view my portfolio", qrX + qr / 2, qrY + qr + 30, {
    size: 18, color: "#94a3b8", maxWidth: qr,
  });
  ctx.textAlign = "left";

  // Summary
  const textW = qrX - MARGIN - 50;
  ctx.font = `400 23px ${FONT}`;
  ctx.fillStyle = "#cbd5e1";
  wrapText(ctx, CARD_SUMMARY, MARGIN, 303, textW, 33);

  // Contact details
  ctx.fillStyle = "#334155";
  ctx.fillRect(MARGIN, 420, textW, 2);
  [
    ["Email", CONTACT.email],
    ["Phone", CONTACT.phone],
    ["Web", CONTACT.website.replace(/^https?:\/\/|\/$/g, "")],
  ].forEach(([label, value], i) => {
    const y = 461 + i * 38;
    fitText(ctx, label, MARGIN, y, { size: 20, weight: 600, color: "#38bdf8", maxWidth: 80 });
    fitText(ctx, value, MARGIN + 85, y, { size: 22, color: "#ffffff", maxWidth: textW - 85 });
  });

  return canvas;
}

/** Renders the card from data.js and saves it as a PNG. */
export async function downloadBusinessCard() {
  const canvas = await renderBusinessCard();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not create the business card image");

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = CONTACT.businessCardFileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
