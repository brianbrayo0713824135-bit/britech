import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const W = 1200;
const H = 630;

const buf = Buffer.alloc(W * H * 4);

function setPixel(x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 4;
  buf[i] = r;
  buf[i + 1] = g;
  buf[i + 2] = b;
  buf[i + 3] = a;
}

function fillRect(x0, y0, x1, y1, r, g, b, a = 255) {
  for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) {
    for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) {
      const i = (y * W + x) * 4;
      const alpha = a / 255;
      buf[i] = buf[i] * (1 - alpha) + r * alpha;
      buf[i + 1] = buf[i + 1] * (1 - alpha) + g * alpha;
      buf[i + 2] = buf[i + 2] * (1 - alpha) + b * alpha;
      buf[i + 3] = 255;
    }
  }
}

function circle(cx, cy, radius, r, g, b, a = 255) {
  const r2 = radius * radius;
  for (let y = Math.floor(cy - radius); y <= Math.ceil(cy + radius); y++) {
    for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x++) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r2) {
        const i = (y * W + x) * 4;
        const alpha = a / 255;
        buf[i] = buf[i] * (1 - alpha) + r * alpha;
        buf[i + 1] = buf[i + 1] * (1 - alpha) + g * alpha;
        buf[i + 2] = buf[i + 2] * (1 - alpha) + b * alpha;
        buf[i + 3] = 255;
      }
    }
  }
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const t = y / H;
    const r = lerp(9, 22, t);
    const g = lerp(9, 16, t);
    const b = lerp(16, 34, t);
    setPixel(x, y, r, g, b);
  }
}

circle(980, 150, 320, 110, 66, 220, 26);
circle(240, 560, 360, 100, 55, 210, 22);
circle(620, 330, 220, 140, 90, 255, 18);

const font = {
  B: [
    "01110",
    "10001",
    "10001",
    "01110",
    "10001",
    "10001",
    "01110",
  ],
  R: [
    "11110",
    "10001",
    "10001",
    "11110",
    "10100",
    "10010",
    "10001",
  ],
  I: [
    "11111",
    "00100",
    "00100",
    "00100",
    "00100",
    "00100",
    "11111",
  ],
  T: [
    "11111",
    "00100",
    "00100",
    "00100",
    "00100",
    "00100",
    "00100",
  ],
  E: [
    "11111",
    "10000",
    "10000",
    "11110",
    "10000",
    "10000",
    "11111",
  ],
  C: [
    "01111",
    "10000",
    "10000",
    "10000",
    "10000",
    "10000",
    "01111",
  ],
  H: [
    "10001",
    "10001",
    "10001",
    "11111",
    "10001",
    "10001",
    "10001",
  ],
  O: [
    "01110",
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "01110",
  ],
  L: [
    "10000",
    "10000",
    "10000",
    "10000",
    "10000",
    "10000",
    "11111",
  ],
  G: [
    "01110",
    "10001",
    "10000",
    "10111",
    "10001",
    "10001",
    "01110",
  ],
  Y: [
    "10001",
    "10001",
    "01010",
    "00100",
    "00100",
    "00100",
    "00100",
  ],
  S: [
    "01111",
    "10000",
    "10000",
    "01110",
    "00001",
    "00001",
    "11110",
  ],
  A: [
    "01110",
    "10001",
    "10001",
    "11111",
    "10001",
    "10001",
    "10001",
  ],
  N: [
    "10001",
    "11001",
    "10101",
    "10011",
    "10001",
    "10001",
    "10001",
  ],
  D: [
    "01110",
    "10001",
    "10001",
    "10001",
    "10001",
    "10001",
    "01110",
  ],
  K: [
    "10001",
    "10010",
    "10100",
    "11000",
    "10100",
    "10010",
    "10001",
  ],
  ".": [
    "00000",
    "00000",
    "00000",
    "00000",
    "00000",
    "01100",
    "01100",
  ],
};

function drawText(text, x, y, scale, r, g, b) {
  let cursor = x;
  for (const char of text.toUpperCase()) {
    const glyph = font[char];
    if (glyph) {
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 5; col++) {
          if (glyph[row][col] === "1") {
            fillRect(cursor + col * scale, y + row * scale, cursor + (col + 1) * scale, y + (row + 1) * scale, r, g, b);
          }
        }
      }
    }
    cursor += 6 * scale;
  }
  return cursor;
}

drawText("BRITECH", 110, 190, 42, 238, 232, 255);
drawText("TECHNOLOGIES", 116, 330, 18, 168, 139, 250);
drawText("WEB  ·  SOFTWARE  ·  NETWORKING", 116, 390, 11, 99, 217, 244);
drawText("KENYA", 116, 440, 14, 255, 255, 255);

circle(1000, 470, 70, 131, 216, 255, 220);
circle(1080, 470, 40, 167, 139, 250, 230);
circle(1040, 360, 26, 255, 255, 255, 200);

const raw = Buffer.alloc(W * (H + 1));
for (let y = 0; y < H; y++) {
  raw[y * (W + 1)] = 0;
  buf.copy(raw, y * (W + 1) + 1, y * W * 4, (y + 1) * W * 4);
}

function crc32(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) {
      crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const typeBuffer = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([len, typeBuffer, data, crc]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8;
ihdr[9] = 6;
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);

const out = path.resolve("public/og-cover.png");
fs.writeFileSync(out, png);
console.log("wrote", out, png.length);