import sharp from "sharp";
import fs from "node:fs";
const svg = fs.readFileSync("../logo.svg", "utf8");
const cropped = svg.replace('viewBox="0 0 1500 1500"', 'viewBox="450 450 600 600"');
await sharp(Buffer.from(cropped), { density: 300 }).resize(500, 500).png().toFile(process.env.TEMP.replace(/\\/g, "/") + "/logo-preview.png");
await sharp(Buffer.from(svg)).resize(400, 400).png().toFile(process.env.TEMP.replace(/\\/g, "/") + "/logo-full.png");
console.log(process.env.TEMP);