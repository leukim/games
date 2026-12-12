#!/usr/bin/env node
/**
 * Converts data/metro/linies_metro.json and data/metro/estacions_metro.json
 * into metro.js, a compact network + SVG payload for the static site.
 *
 * Coordinates are WGS84 (lon, lat). For Barcelona (~41.38° N), an equirectangular
 * projection scaled to metres preserves true local proportions for the SVG map.
 *
 * Usage: node scripts/build-metro.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const liniesPath = resolve(root, "data/metro/linies_metro.json");
const estacionsPath = resolve(root, "data/metro/estacions_metro.json");
const outPath = resolve(root, "metro.js");

const METERS_PER_DEG_LAT = 111320;
const REF_LAT = 41.38;
const COS_LAT = Math.cos((REF_LAT * Math.PI) / 180);
const PADDING = 700; // metres around the network for edge station labels

function parsePicto(picto) {
  const tokens = String(picto || "").match(/L\d+[NS]?|FM/g) ?? [];
  return tokens.filter((token) => token !== "FM");
}

function toMeters([lon, lat]) {
  return [lon * COS_LAT * METERS_PER_DEG_LAT, lat * METERS_PER_DEG_LAT];
}

function projectToPolyline(pt, coords) {
  const [px, py] = pt;
  let bestDist2 = Infinity;
  let bestSeg = 0;
  let bestT = 0;
  let bestAlong = 0;
  let cumLen = 0;

  for (let i = 0; i < coords.length - 1; i++) {
    const [x1, y1] = coords[i];
    const [x2, y2] = coords[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const segLen2 = dx * dx + dy * dy;
    const segLen = Math.sqrt(segLen2);
    let t = segLen2 > 0 ? ((px - x1) * dx + (py - y1) * dy) / segLen2 : 0;
    t = Math.max(0, Math.min(1, t));
    const projX = x1 + t * dx;
    const projY = y1 + t * dy;
    const ex = px - projX;
    const ey = py - projY;
    const d2 = ex * ex + ey * ey;

    if (d2 < bestDist2) {
      bestDist2 = d2;
      bestSeg = i;
      bestT = t;
      bestAlong = cumLen + t * segLen;
    }
    cumLen += segLen;
  }

  return { along: bestAlong, seg: bestSeg, t: bestT };
}

function slicePolyline(coords, aProj, bProj, aPt, bPt) {
  const points = [aPt];
  for (let i = aProj.seg + 1; i <= bProj.seg; i++) {
    points.push(coords[i]);
  }
  points.push(bPt);
  return points;
}

const liniesRaw = JSON.parse(readFileSync(liniesPath, "utf8"));
const estacionsRaw = JSON.parse(readFileSync(estacionsPath, "utf8"));

const metroLineFeatures = liniesRaw.features
  .filter((feature) => feature.properties?.NOM_TIPUS_TRANSPORT === "METRO")
  .sort((a, b) => (a.properties.ORDRE_LINIA ?? 99) - (b.properties.ORDRE_LINIA ?? 99));

const stationRecords = [];
const stationIndexByName = new Map();
let latestDate = "";

for (const feature of estacionsRaw.features) {
  const props = feature.properties ?? {};
  const lines = parsePicto(props.PICTO);
  if (lines.length === 0) continue;

  const date = String(props.DATA ?? "").slice(0, 10);
  if (date > latestDate) latestDate = date;

  const name = props.NOM_ESTACIO;
  const meterPt = toMeters(feature.geometry.coordinates);
  stationIndexByName.set(name, stationRecords.length);
  stationRecords.push({
    name,
    lines,
    meterPt,
  });
}

const lineMeterCoords = new Map();
let minX = Infinity;
let minY = Infinity;
let maxX = -Infinity;
let maxY = -Infinity;

for (const station of stationRecords) {
  const [x, y] = station.meterPt;
  minX = Math.min(minX, x);
  minY = Math.min(minY, y);
  maxX = Math.max(maxX, x);
  maxY = Math.max(maxY, y);
}

for (const feature of metroLineFeatures) {
  const lineId = feature.properties.NOM_LINIA;
  const coords = feature.geometry.coordinates[0].map(toMeters);
  lineMeterCoords.set(lineId, coords);
  for (const [x, y] of coords) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
}

const width = Math.ceil(maxX - minX + PADDING * 2);
const height = Math.ceil(maxY - minY + PADDING * 2);

const project = ([x, y]) => [Math.round(x - minX + PADDING), Math.round(maxY - y + PADDING)];

const toPath = (points) => {
  const projected = [];
  for (const pt of points) {
    const [px, py] = project(pt);
    const prev = projected[projected.length - 1];
    if (!prev || prev[0] !== px || prev[1] !== py) {
      projected.push([px, py]);
    }
  }
  return `M${projected.map(([x, y]) => `${x} ${y}`).join("L")}`;
};

const edgeMap = new Map();
const lines = metroLineFeatures.map((feature) => {
  const props = feature.properties;
  const id = props.NOM_LINIA;
  const coords = lineMeterCoords.get(id);

  const onLine = stationRecords
    .filter((station) => station.lines.includes(id))
    .map((station) => ({
      station,
      proj: projectToPolyline(station.meterPt, coords),
    }))
    .sort((a, b) => a.proj.along - b.proj.along);

  for (let i = 0; i < onLine.length - 1; i++) {
    const left = onLine[i];
    const right = onLine[i + 1];
    const idxA = stationIndexByName.get(left.station.name);
    const idxB = stationIndexByName.get(right.station.name);
    const [a, b] = idxA < idxB ? [idxA, idxB] : [idxB, idxA];
    const key = `${a}:${b}`;

    if (!edgeMap.has(key)) {
      const segPts = slicePolyline(coords, left.proj, right.proj, left.station.meterPt, right.station.meterPt);
      edgeMap.set(key, {
        a,
        b,
        lines: [id],
        path: toPath(idxA < idxB ? segPts : [...segPts].reverse()),
      });
    } else {
      const existing = edgeMap.get(key);
      if (!existing.lines.includes(id)) existing.lines.push(id);
    }
  }

  return {
    id,
    desc: props.DESC_LINIA,
    color: `#${props.COLOR_LINIA}`,
    textColor: `#${props.COLOR_TEXT_LINIA}`,
    path: toPath(coords),
    stations: onLine.map((item) => stationIndexByName.get(item.station.name)),
  };
});

const stations = stationRecords.map((station) => {
  const [x, y] = project(station.meterPt);
  return {
    name: station.name,
    lines: station.lines,
    x,
    y,
  };
});

const edges = [...edgeMap.values()];

const payload = {
  generated: latestDate || new Date().toISOString().slice(0, 10),
  width,
  height,
  lines,
  stations,
  edges,
};

const output = `/* Generated by scripts/build-metro.mjs from data/metro/linies_metro.json and data/metro/estacions_metro.json. Do not edit by hand. */
window.GEOGAME_METRO = ${JSON.stringify(payload)};
`;

writeFileSync(outPath, output, "utf8");

console.log(
  `Wrote ${stations.length} stations, ${lines.length} lines and ${edges.length} edges to metro.js ` +
    `(${(output.length / 1024).toFixed(1)} kB, viewBox ${width}×${height}).`
);
