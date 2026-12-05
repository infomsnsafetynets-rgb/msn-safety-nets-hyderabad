/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const TARGET_ROOT = path.resolve(__dirname, "..");
const REFS = [
  {
    name: "shrishti-enterprises",
    dir: "c:\\Users\\thepl\\.gemini\\antigravity\\scratch\\shrishti-enterprises",
  },
  {
    name: "bharat-kumar-enterprises",
    dir: "c:\\Users\\thepl\\.gemini\\antigravity\\scratch\\bharat-kumar-enterprises",
  },
];

function walkFiles(dir, exts = [".ts", ".tsx"]) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.includes(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

function isLikelyCodeOrCss(str) {
  if (!str || !str.includes(" ")) return true;
  if (/^(https?:\/\/|\/images\/|mailto:|tel:|linear-gradient)/.test(str)) return true;
  if (/^[Mm]\s*-?\d/.test(str)) return true; // SVG path
  if (/(bg-|text-|px-|py-|mx-|my-|flex|grid|rounded-|border-|shadow-|hover:|focus:|sm:|md:|lg:|xl:)/.test(str)) {
    return true;
  }
  return false;
}

function extractVisibleText(source) {
  let code = source
    // Remove imports
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, " ")
    // Remove single-line and multi-line comments
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    // Remove noisy technical JSX attributes
    .replace(/\b(className|d|viewBox|strokeWidth|strokeLinecap|strokeLinejoin|fill|stroke|sizes|href|src|id|name|htmlFor|type|method|action|referrerPolicy|target|rel|style)=\s*(?:"[^"]*"|'[^']*'|\{[^}]*\})/g, " ");

  const chunks = [];

  // 1) Extract JSX text nodes: > ... <
  const jsxTextRe = />([^<>{]+)</g;
  let m;
  while ((m = jsxTextRe.exec(code)) !== null) {
    const t = m[1].trim();
    if (t) chunks.push(t);
  }

  // 2) Extract string/template literals containing prose
  const strRe = /(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g;
  while ((m = strRe.exec(code)) !== null) {
    const raw = m[2].replace(/\$\{[^}]+\}/g, " ").trim();
    if (!isLikelyCodeOrCss(raw)) {
      chunks.push(raw);
    }
  }

  return chunks
    .join(" ")
    .replace(/&amp;/g, "and")
    .replace(/&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;|&lsquo;|&rsquo;/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getShingles(text, size = 5) {
  const words = text.split(" ").filter(Boolean);
  const set = new Set();
  if (words.length < size) return set;
  for (let i = 0; i <= words.length - size; i++) {
    set.add(words.slice(i, i + size).join(" "));
  }
  return set;
}

function buildReferenceShingles() {
  const refSets = {};
  const allRef = new Set();
  for (const ref of REFS) {
    const files = [
      ...walkFiles(path.join(ref.dir, "app")),
      ...walkFiles(path.join(ref.dir, "components")),
      ...walkFiles(path.join(ref.dir, "lib")),
      ...walkFiles(path.join(ref.dir, "src")),
    ];
    const s = new Set();
    for (const f of files) {
      const text = extractVisibleText(fs.readFileSync(f, "utf8"));
      for (const sh of getShingles(text, 5)) {
        s.add(sh);
        allRef.add(sh);
      }
    }
    refSets[ref.name] = { count: files.length, shingles: s };
  }
  return { refSets, allRef };
}

function main() {
  const { refSets, allRef } = buildReferenceShingles();
  console.log("Reference corpora loaded:");
  for (const [name, info] of Object.entries(refSets)) {
    console.log(`  - ${name}: ${info.count} files, ${info.shingles.size} unique 5-word shingles`);
  }
  console.log("");

  const targetFiles = [
    ...walkFiles(path.join(TARGET_ROOT, "app")),
    ...walkFiles(path.join(TARGET_ROOT, "components")),
    ...walkFiles(path.join(TARGET_ROOT, "lib")),
  ];

  let anyFailed = false;
  const rows = [];

  for (const file of targetFiles) {
    const rel = path.relative(TARGET_ROOT, file).replace(/\\/g, "/");
    const text = extractVisibleText(fs.readFileSync(file, "utf8"));
    const shingles = getShingles(text, 5);
    if (shingles.size === 0) {
      rows.push({ rel, total: 0, matched: 0, pct: 0, shrishtiPct: 0, bharatPct: 0 });
      continue;
    }

    let matchedUnion = 0;
    let matchedShrishti = 0;
    let matchedBharat = 0;
    for (const sh of shingles) {
      if (allRef.has(sh)) matchedUnion++;
      if (refSets["shrishti-enterprises"]?.shingles.has(sh)) matchedShrishti++;
      if (refSets["bharat-kumar-enterprises"]?.shingles.has(sh)) matchedBharat++;
    }

    const pct = (matchedUnion / shingles.size) * 100;
    const shrishtiPct = (matchedShrishti / shingles.size) * 100;
    const bharatPct = (matchedBharat / shingles.size) * 100;
    if (pct >= 10) anyFailed = true;

    rows.push({ rel, total: shingles.size, matched: matchedUnion, pct, shrishtiPct, bharatPct });
  }

  rows.sort((a, b) => b.pct - a.pct);

  for (const r of rows) {
    const status = r.pct < 10 ? "PASS" : "FAIL";
    console.log(
      `${status.padEnd(4)} | ${r.pct.toFixed(2).padStart(6)}% (shrishti: ${r.shrishtiPct
        .toFixed(1)
        .padStart(5)}%, bharat: ${r.bharatPct.toFixed(1).padStart(5)}%) | ${String(r.matched).padStart(
        3
      )}/${String(r.total).padStart(3)} shingles | ${r.rel}`
    );
  }

  const failing = rows.filter((r) => r.pct >= 10);
  console.log(`\nSummary: ${rows.length - failing.length}/${rows.length} files < 10% overlap.`);
  if (anyFailed) {
    process.exitCode = 1;
  }
}

main();
