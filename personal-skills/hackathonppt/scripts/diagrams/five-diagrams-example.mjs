// Usage: node build-releasegate.mjs [output-dir]
// The five ReleaseGate architecture diagrams for the pitch deck. They keep the layout of the
// RelayProof v2 diagrams (bifrost research/pitch/architecture-diagrams/tools/build-generic.mjs)
// box for box and arrow for arrow, relabelled for ReleaseGate. Style follows the house
// Excalidraw rules: black ink only, no fills, Excalifont, roughness 1, stroke width 2.
// Writes <name>.excalidraw and <name>.clip.json (for pasting into excalidraw.com).
import fs from "node:fs";

const HERE = import.meta.dirname;
const OUT = process.argv[2] ?? HERE;
// Excalifont glyph widths (per 1px of font size), measured on excalidraw.com.
const CW = JSON.parse(fs.readFileSync(`${HERE}/excalifont-widths.json`, "utf8"));
const INK = "#1e1e1e";

let seedState = 11;
const rnd = () => { seedState = (seedState * 48271) % 2147483647; return seedState; };
let idc = 0;

function base(type, x, y, w, h, extra = {}) {
  const id = `rg-${type}-${++idc}`;
  return {
    id, type, x, y, width: w, height: h, angle: 0,
    strokeColor: INK, backgroundColor: "transparent", fillStyle: "solid",
    strokeWidth: 2, strokeStyle: "solid", roughness: 1, opacity: 100,
    groupIds: [], frameId: null, roundness: null, seed: rnd(), version: 1,
    versionNonce: rnd(), isDeleted: false, boundElements: null,
    updated: 1765180000000, link: null, locked: false, ...extra,
  };
}

function textWidth(line, size) {
  let w = 0;
  for (const ch of line) w += (CW[ch] ?? 0.6) * size;
  return w;
}

function makeScene(k) {
  const els = [];
  const S = (v) => Math.round(v * k * 100) / 100;
  const api = {
    // Invisible rectangle that keeps the exported canvas the size of the original image.
    FRAME(w, h) {
      const pad = 10 / k;
      els.push(base("rectangle", S(pad), S(pad), S(w - 2 * pad), S(h - 2 * pad), { strokeColor: "transparent" }));
    },
    R(x1, y1, x2, y2, o = {}) {
      els.push(base("rectangle", S(x1), S(y1), S(x2 - x1), S(y2 - y1), { roundness: { type: 3 }, strokeStyle: o.dashed ? "dashed" : "solid" }));
    },
    E(x1, y1, x2, y2) {
      els.push(base("ellipse", S(x1), S(y1), S(x2 - x1), S(y2 - y1)));
    },
    // Text with its top-left corner at (x, y) in original pixels.
    T(x, y, text, size, o = {}) {
      const lines = text.split("\n");
      const w = Math.max(...lines.map((l) => textWidth(l, size)));
      const h = lines.length * size * 1.25;
      let tx = S(x);
      if (o.align === "center") tx -= w / 2;
      if (o.align === "right") tx -= w;
      els.push(base("text", tx, S(y), w, h, {
        text, originalText: text, fontSize: size,
        fontFamily: 5, textAlign: o.align ?? "left", verticalAlign: "top",
        containerId: null, autoResize: true, lineHeight: 1.25,
      }));
    },
    // Text centred on (cx, cy) in original pixels.
    TC(cx, cy, text, size, o = {}) {
      const lines = text.split("\n");
      const h = lines.length * size * 1.25;
      api.T(cx, cy - h / 2 / k, text, size, { ...o, align: "center" });
    },
    // Arrow or line through points in original pixels.
    A(pts, o = {}) {
      const p = pts.map(([x, y]) => [S(x), S(y)]);
      const [x0, y0] = p[0];
      const rel = p.map(([x, y]) => [Math.round((x - x0) * 100) / 100, Math.round((y - y0) * 100) / 100]);
      const xs = rel.map((q) => q[0]);
      const ys = rel.map((q) => q[1]);
      const isLine = o.line === true;
      els.push(base(isLine ? "line" : "arrow", x0, y0, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), {
        strokeStyle: o.dashed ? "dashed" : "solid",
        roundness: pts.length > 2 ? { type: 2 } : null,
        points: rel, lastCommittedPoint: null, startBinding: null, endBinding: null,
        startArrowhead: o.start ? "arrow" : null,
        endArrowhead: isLine ? null : "arrow",
        ...(isLine ? { polygon: false } : { elbowed: false }),
      }));
    },
  };
  return { els, api };
}

function save(name, els) {
  for (const e of els) {
    const ok = (e.strokeColor === INK || e.strokeColor === "transparent") && e.backgroundColor === "transparent";
    if (!ok) throw new Error(`${name}: element ${e.id} has a colour`);
  }
  const scene = {
    type: "excalidraw", version: 2, source: "https://excalidraw.com",
    elements: els,
    appState: { viewBackgroundColor: "#ffffff", gridSize: 20, exportBackground: true, exportWithDarkMode: false, exportScale: 2 },
    files: {},
  };
  fs.writeFileSync(`${OUT}/${name}.excalidraw`, JSON.stringify(scene, null, 1));
  fs.writeFileSync(`${OUT}/${name}.clip.json`, JSON.stringify({ type: "excalidraw/clipboard", elements: els, files: {} }));
  console.log(name, els.length, "elements");
}

// 1. Microservices architecture: one package assessment from request to stored verdict.
{
  const { els, api: d } = makeScene(0.535);
  d.FRAME(2576, 1317);
  d.R(78, 256, 278, 426); d.TC(178, 340, "Browser\nor Amber", 15);
  d.R(305, 48, 615, 318);
  d.T(322, 62, "POST /v1/assess\nproject: ALPHA\npackage: SWGR-A\nas_of: 2026-12-07\npolicy: alpha.yaml\nfiles: PO, submittal,\nquote, schedule", 14);
  d.TC(737, 183, "ReleaseGate API", 15);
  d.R(620, 218, 840, 628);
  d.R(640, 250, 810, 400); d.TC(725, 325, "auth +\nrate limit +\nhash files", 10.5);
  d.R(646, 433, 808, 592); d.TC(727, 512, "enqueue\nassess\njob", 10.5);
  d.A([[283, 342], [618, 342]]);
  d.A([[614, 369], [283, 369]]);
  d.T(330, 385, "job_id + envelope", 15);
  d.A([[840, 412], [915, 433]]);
  d.R(946, 148, 1162, 408);
  d.T(962, 162, "job_id: job-142\nstage: ingest", 10.5);
  d.T(962, 228, "package: SWGR-A\nPO revisions: 4\nsubmittal: Rev B\nreview stamps\nquote: Q-SG-2231\nschedule: ROS date\nsha256 per file", 8.5);
  d.R(918, 428, 1174, 484); d.TC(1046, 516, "Redis queue", 15);
  d.A([[1174, 443], [1240, 410]]);
  d.T(1275, 76, "workers read,\ncheck and date;\ncode decides", 15);
  d.R(1240, 198, 1500, 780);
  d.R(1274, 231, 1476, 382); d.TC(1375, 306, "Worker 1\nread + cite", 15);
  d.R(1278, 418, 1456, 548); d.TC(1367, 483, "Worker 2\nrules R1-R10", 13);
  d.R(1278, 594, 1456, 724); d.TC(1367, 659, "Worker 3\nwindow +\npriority", 14);
  d.A([[1506, 280], [1628, 290]]);
  d.R(1627, 68, 1850, 235); d.T(1645, 84, "verdict_written\npackage: SWGR-A\ndecision: blocked", 11);
  d.T(1908, 93, "graph_synced\nhand-offs\ndrafted", 15);
  d.R(1630, 262, 2007, 318); d.TC(1800, 347, "events queue", 15);
  d.A([[1785, 372], [1993, 588]]);
  d.TC(2062, 606, "Evidence store", 15);
  d.R(1933, 652, 2191, 1090); d.TC(2062, 871, "Postgres\nversioned\nverdicts", 13);
  d.E(2285, 655, 2457, 815); d.TC(2371, 735, "Neo4j\ngraph\nupdated", 14);
  d.E(2318, 868, 2490, 1020); d.TC(2404, 944, "S3 files\nhashed,\nkept", 15);
  d.A([[2193, 748], [2288, 735]]);
  d.A([[2193, 855], [2322, 900]]);
  d.A([[2000, 282], [1880, 560], [1720, 830], [1500, 965], [1150, 1010], [828, 998]]);
  d.T(1060, 1030, "verdicts and citations read on every page load", 12);
  d.TC(718, 728, "ReleaseGate board /board", 15);
  d.R(582, 758, 826, 1282); d.TC(704, 1020, "release board,\nevidence viewer,\nreview queue", 11);
  d.A([[582, 845], [258, 426]]);
  d.T(97, 636, "decision per package:\nready / blocked /\nneeds_human", 14);
  save("1-microservices-architecture", els);
}

// 2. User interaction: one address, a load balancer, three API + MCP replicas, Prometheus,
//    and the shared stores every replica reads.
{
  const { els, api: d } = makeScene(0.5);
  d.FRAME(2150, 1263);
  d.TC(280, 128, "Buyers, engineers, Amber", 14);
  d.R(118, 168, 442, 1105);
  d.A([[446, 528], [810, 528]]);
  d.T(468, 488, "releasegate.pallabdas.me", 13);
  d.E(818, 418, 1055, 645); d.TC(936, 531, "LB", 22);
  d.TC(1469, 50, "API + MCP replicas", 14);
  d.R(1260, 77, 1678, 1170);
  d.R(1310, 136, 1613, 391); d.TC(1461, 263, "replica 1\nREST API +\nMCP server", 13);
  d.R(1316, 448, 1627, 690); d.TC(1471, 569, "replica 2\nREST API +\nMCP server", 13);
  d.R(1310, 744, 1620, 1011); d.TC(1465, 877, "replica 3\nREST API +\nMCP server", 13);
  d.A([[1000, 432], [1305, 235]]);
  d.A([[1045, 587], [1305, 843]]);
  d.R(595, 824, 948, 1207);
  d.T(620, 872, "Prometheus", 14);
  d.T(620, 940, "api-1:8000/metrics\napi-2:8000/metrics\napi-3:8000/metrics", 12);
  d.A([[945, 852], [1305, 345]]);
  d.A([[955, 1040], [1310, 575]]);
  d.A([[955, 1090], [1305, 900]]);
  d.A([[1682, 615], [1756, 615]]);
  d.R(1760, 430, 2100, 800);
  d.TC(1930, 500, "Shared stores", 14);
  d.TC(1930, 640, "Postgres 16\nNeo4j AuraDB\nS3 file store", 12);
  save("2-user-interaction", els);
}

// 3. Full deployment workflow: GitHub, CI with the evaluation gate, registry, gitops repo,
//    k8s cluster with Argo CD. Note: what the hosted demo runs on today.
{
  const { els, api: d } = makeScene(0.5);
  d.FRAME(1999, 1156);
  d.A([[42, 183], [187, 282]]);
  d.A([[42, 320], [190, 320]]);
  d.A([[64, 446], [187, 370]]);
  d.T(234, 172, "github.com/PDGamerSG/releasegate", 15);
  d.R(187, 236, 616, 503);
  d.TC(401, 370, "rules · docai · schedule\napi · mcp · web · eval", 13);
  d.A([[616, 316], [748, 316]]);
  d.R(744, 259, 1345, 631);
  d.T(779, 290, "1. ruff + pyright + pytest\n2. eval gate: no new false ready\n3. build api, mcp, web images\n4. push the images to the registry\n5. update the k8s deployment file\n6. commit to the gitops repo", 14);
  d.R(1060, 543, 1332, 598); d.TC(1196, 571, "ci.yml", 15);
  d.A([[1250, 255], [1385, 115]]);
  d.R(1381, 69, 1652, 264); d.T(1425, 128, "registry", 15.6); d.T(1425, 180, "api · mcp · web", 12);
  d.A([[1655, 115], [1780, 118], [1880, 200], [1920, 380], [1900, 500], [1838, 600]], { line: true });
  d.T(1555, 465, "k8s cluster", 15.6);
  d.R(1522, 506, 1900, 903);
  d.E(1588, 678, 1782, 845); d.TC(1685, 760, "argocd", 15.6);
  d.A([[1590, 785], [700, 883]], { line: true });
  d.T(262, 645, "github.com/PDGamerSG/\nreleasegate-gitops", 15.6);
  d.R(229, 731, 768, 1012);
  d.T(268, 762, "releasegate", 15.6);
  d.T(394, 802, "deployment.yml", 15.6);
  d.A([[884, 532], [620, 797]]);
  d.T(1150, 960, "hosted demo today: render.yaml Blueprint\non Render, graph on Neo4j AuraDB", 12);
  save("3-deployment-workflow", els);
}

// 4. Scaling: queued jobs drive the autoscaler, which grows the worker group.
{
  const { els, api: d } = makeScene(0.51);
  d.FRAME(2520, 1469);
  d.R(792, 268, 1077, 446); d.T(824, 296, "Aggregate\njobs queued\n+ OCR pages", 15);
  d.A([[1077, 343], [1548, 203]]);
  d.T(1250, 168, "> 100 jobs waiting", 15);
  d.R(1562, 52, 2022, 330); d.TC(1792, 191, "k8s autoscaler\n(HPA on queue)", 17);
  d.A([[1873, 348], [2012, 678]]);
  d.T(1955, 450, "Increase to\n10 worker nodes", 21);
  d.T(1912, 712, "Auto scaling group", 20.5);
  const inner = [[22, 13, 158, 101], [177, 13, 313, 101], [329, 13, 465, 101], [26, 140, 162, 228], [185, 142, 321, 230], [333, 142, 469, 230]];
  const groups = [[200, 642, "Worker node 1"], [1062, 642, "Worker node 2"], [200, 1095, "Worker node 3"], [1070, 1104, "Worker node 4"]];
  for (const [gx, gy, label] of groups) {
    d.T(gx + 5, gy - 27, label, 9);
    d.R(gx, gy, gx + 498, gy + 273);
    for (const [a, b, c, e] of inner) d.R(gx + a, gy + b, gx + c, gy + e);
  }
  d.A([[508, 648], [918, 432]]);
  d.A([[706, 1108], [913, 490]]);
  d.A([[1057, 1123], [929, 490]]);
  d.A([[1316, 635], [942, 445]]);
  d.T(1700, 960, "each node: read, OCR and rules workers\nTesseract stops a page at 60 s\nevery node loads the same policy YAML", 13);
  save("4-scaling", els);
}

// 5. Monitoring: a nightly evaluation run pushes its scores; Prometheus pulls the API and
//    MCP server; the dashboard watches false ready, accuracy, latency and model cost.
{
  const { els, api: d } = makeScene(0.565);
  d.FRAME(2324, 1576);
  d.R(247, 53, 571, 240); d.TC(409, 147, "short lived job\nnightly eval run", 17);
  d.A([[420, 240], [420, 362]]);
  d.T(470, 280, "push", 16);
  d.T(120, 300, "Push gateway", 19);
  d.R(88, 366, 759, 651);
  d.A([[718, 653], [890, 945]]);
  d.T(680, 700, "push\nmetrics", 17);
  d.T(110, 708, "API node (Linux)", 13.5);
  d.R(90, 750, 600, 1540);
  d.R(467, 768, 581, 874); d.TC(524, 821, "node\nexporter", 12);
  d.A([[858, 950], [586, 805]]);
  d.A([[583, 822], [853, 968]]);
  d.R(354, 950, 576, 1152); d.T(560, 1030, "/metrics", 13, { align: "right" });
  d.TC(465, 1190, "ReleaseGate API", 13);
  d.T(655, 1015, "pulls metrics", 13);
  d.A([[853, 1056], [580, 1050]]);
  d.A([[586, 1084], [855, 1084]]);
  d.R(354, 1268, 576, 1470); d.T(565, 1300, "/metrics", 13, { align: "right" });
  d.TC(465, 1500, "MCP server", 13);
  d.T(655, 1287, "pulls metrics", 13);
  d.A([[858, 1316], [588, 1318]]);
  d.A([[578, 1357], [858, 1357]]);
  d.T(890, 448, "k8s cluster", 19);
  d.R(888, 518, 1558, 803);
  d.T(923, 528, "node 1", 17);
  d.T(1309, 526, "node 2", 17);
  d.R(916, 569, 1140, 770);
  for (const [a, b, c, e] of [[942, 588, 1000, 655], [1018, 588, 1076, 652], [942, 676, 1000, 740], [1024, 676, 1082, 742]]) d.R(a, b, c, e);
  d.R(1309, 572, 1533, 774);
  for (const [a, b, c, e] of [[1336, 589, 1394, 654], [1420, 588, 1478, 652], [1343, 676, 1401, 741], [1425, 676, 1483, 741]]) d.R(a, b, c, e);
  d.A([[1199, 800], [1199, 950]], { line: true });
  d.T(1210, 840, "service discovery", 17);
  d.R(861, 951, 1288, 1478); d.TC(1075, 1205, "Prometheus", 24.7);
  d.T(1755, 857, "Prometheus UI", 19.5);
  d.R(1678, 983, 2105, 1560); d.TC(1891, 1270, "false ready · accuracy\np95 latency · model cost", 13);
  d.A([[1678, 1192], [1500, 1218], [1422, 1200], [1418, 1085], [1298, 1070]]);
  d.T(1440, 1110, "PromQL\nquery", 17);
  save("5-monitoring", els);
}
