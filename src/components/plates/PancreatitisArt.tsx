/**
 * Stage plate artwork for acute pancreatitis (figure GI-PAN-P).
 *
 * One fixed drawing at three scales. The anatomy never moves between stages;
 * each stage only switches named overlay groups on or off, so a learner sees
 * exactly what changed. Every group carries data-layer="<name>" so an editor or
 * illustrator can find it in the exported SVG.
 *
 *   Panel A  organ scale   gallbladder, bile ducts, pancreas, duodenum
 *   Panel B  cell scale    one acinus: three acinar cells round a lumen
 *   Panel C  body scale    a systemic capillary and three organs
 *
 * Simplified teaching schematic, not to scale. Needs review by a clinician or
 * medical illustrator before public release.
 */

export type Panel = "A" | "B" | "C";

export const pancreatitisLayers = [
  "stone",
  "pressure",
  "alcohol",
  "inflamed",
  "nerve",
  "gut",
  "fat",
  "necrosis",
  "granules",
  "activation",
  "cascade",
  "injury",
  "leakout",
  "cytokine",
  "enzymes",
  "cytokine-c",
  "leak",
  "heart",
  "organs",
  "ca-normal",
  "ca-low",
] as const;
export type PancreatitisLayer = (typeof pancreatitisLayers)[number];

type ArtProps = {
  show: ReadonlySet<string>;
  fresh: ReadonlySet<string>;
  focus: ReadonlySet<Panel>;
  /** Unique prefix for ids inside <defs>, so several plates can share a page. */
  uid: string;
  title: string;
  desc: string;
  /** Crop to the panels in focus (used on narrow screens so labels stay readable). */
  crop?: boolean;
};

const boxes: Record<Panel, [number, number, number, number]> = {
  A: [20, 20, 580, 740],
  B: [600, 20, 1180, 400],
  C: [600, 420, 1180, 740],
};
/** The smallest viewBox that holds the given panels. */
export function viewBoxFor(focus: ReadonlySet<Panel>): string {
  const bs = [...focus].map((p) => boxes[p]);
  if (!bs.length) return "0 0 1200 760";
  const x0 = Math.min(...bs.map((b) => b[0])) - 8;
  const y0 = Math.min(...bs.map((b) => b[1])) - 8;
  const x1 = Math.max(...bs.map((b) => b[2])) + 8;
  const y1 = Math.max(...bs.map((b) => b[3])) + 8;
  return `${x0} ${y0} ${x1 - x0} ${y1 - y0}`;
}

const pancreasPath =
  "M240,420 C250,370 320,360 362,398 C402,380 470,352 545,346 C562,350 562,386 540,396 C472,410 412,440 372,470 C362,540 332,612 272,602 C236,592 232,470 240,420 Z";

const granules: [number, number][] = [
  [736, 142], [760, 136], [784, 142], [728, 170], [752, 166], [776, 168], [796, 174], [740, 198], [764, 196], [788, 202],
];
const activated = new Set([1, 4, 6, 8]);

export default function PancreatitisArt({ show, fresh, focus, uid, title, desc, crop }: ArtProps) {
  const L = (name: PancreatitisLayer) => ({
    "data-layer": name,
    className: `ov${show.has(name) ? " on" : ""}${fresh.has(name) ? " fresh" : ""}`,
    "aria-hidden": true as const,
  });
  const panel = (p: Panel) => `panel${focus.has(p) ? " focus" : ""}`;
  const arrow = `url(#${uid}-arrow)`;
  const arrowRose = `url(#${uid}-arrow-rose)`;

  return (
    <svg viewBox={crop ? viewBoxFor(focus) : "0 0 1200 760"} role="img" aria-labelledby={`${uid}-t ${uid}-d`} className="plate-svg">
      <title id={`${uid}-t`}>{title}</title>
      <desc id={`${uid}-d`}>{desc}</desc>
      <defs>
        <marker id={`${uid}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-ink" />
        </marker>
        <marker id={`${uid}-arrow-rose`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-rose" />
        </marker>
      </defs>

      {/* ───────── Panel A: organ scale ───────── */}
      <g data-layer="panel-a" className={panel("A")}>
        <rect x="20" y="20" width="560" height="720" rx="14" className="frame" />
        <text x="40" y="56" className="ptitle">A · Organ</text>
        <text x="40" y="80" className="psub">Bile ducts, pancreas and duodenum, seen from the front</text>

        <g data-layer="anatomy-a">
          {/* gallbladder and ducts */}
          <path d="M150,130 C112,140 104,210 140,240 C168,262 204,238 210,204 C216,172 192,124 150,130 Z" className="bile-organ" />
          <path d="M206,186 C240,190 268,186 300,180" className="duct" />
          <path d="M300,96 L300,180 C298,300 262,420 226,478" className="duct" />
          {/* duodenum: a C-shaped loop round the head of the pancreas */}
          <path d="M392,330 C260,326 206,372 205,480 C206,590 256,644 360,644 L470,644" className="gut" />
          <path d="M392,330 C260,326 206,372 205,480 C206,590 256,644 360,644 L470,644" className="gut-line" />
          {/* pancreas and its main duct */}
          <path d={pancreasPath} className="pancreas" />
          <path d="M535,372 C462,386 404,412 362,440 C320,466 270,476 228,480" className="pduct" />
          <circle cx="224" cy="480" r="6" className="ampulla" />
          {/* where panel B zooms in */}
          <circle cx="455" cy="396" r="16" className="zoom" />
          <path d="M471,392 C520,360 560,250 600,190" className="zoom-line" />
        </g>

        <g data-layer="labels-a" className="labels" aria-hidden="true">
          <path d="M120,118 L140,134" className="leader" />
          <text x="40" y="112">Gallbladder</text>
          <text x="290" y="316" className="small">from stomach</text>
          <path d="M312,214 L302,214" className="leader" />
          <text x="318" y="220">Common bile duct</text>
          <path d="M130,500 L218,482" className="leader" />
          <text x="40" y="508">Ampulla</text>
          <text x="40" y="530" className="small">shared exit of both ducts</text>
          <path d="M130,604 L188,600" className="leader" />
          <text x="40" y="610">Duodenum</text>
          <path d="M440,540 L440,436" className="leader" />
          <text x="390" y="564">Pancreatic duct</text>
          <text x="478" y="334">Pancreas</text>
          <text x="488" y="408" className="small">Fig. B</text>
        </g>

        <g {...L("stone")}>
          <ellipse cx="226" cy="478" rx="12" ry="9" className="stone" />
          <path d="M150,448 L212,474" className="leader rose" />
          <text x="30" y="414" className="callout">Gallstone stuck</text>
          <text x="30" y="440" className="callout">at the ampulla</text>
        </g>
        <g {...L("pressure")}>
          {[[292, 470], [336, 452]].map(([x, y]) => (
            <g key={x}>
              <path d={`M${x},${y - 8} L${x},${y - 30}`} markerEnd={arrowRose} className="force" />
              <path d={`M${x},${y + 8} L${x},${y + 30}`} markerEnd={arrowRose} className="force" />
            </g>
          ))}
          <path d="M300,662 L318,500" className="leader rose" />
          <text x="40" y="684" className="callout">Outflow blocked: pressure rises</text>
          <text x="40" y="710" className="callout">in the pancreatic duct</text>
        </g>
        <g {...L("alcohol")}>
          <rect x="326" y="226" width="240" height="64" rx="8" className="tagbox" />
          <text x="338" y="252" className="callout">Alcohol acts on</text>
          <text x="338" y="278" className="callout">acinar cells directly</text>
          <path d="M470,292 L480,360" markerEnd={arrowRose} className="force dashed" />
        </g>
        <g {...L("inflamed")}>
          <path d={pancreasPath} className="inflamed" />
          <text x="338" y="262" className="callout">Gland swells</text>
        </g>
        <g {...L("nerve")}>
          <path d="M392,452 l-10,18 l14,6 l-12,20 l14,6 l-12,22" className="pain" />
          <path d="M462,428 l-10,18 l14,6 l-12,20 l14,6 l-12,22" className="pain" />
          <text x="40" y="684" className="callout">Inflammation irritates nerves at</text>
          <text x="40" y="710" className="callout">the back of the abdomen</text>
        </g>
        <g {...L("gut")}>
          <path d="M392,330 C260,326 206,372 205,480 C206,590 256,644 360,644 L470,644" className="gut-slow" />
          <rect x="188" y="540" width="10" height="34" rx="2" className="fill-rose" />
          <rect x="212" y="540" width="10" height="34" rx="2" className="fill-rose" />
          <text x="30" y="414" className="callout">Nearby gut slows</text>
          <text x="30" y="440" className="callout">(ileus): vomiting</text>
        </g>
        <g {...L("fat")}>
          {[[512, 440, 20], [552, 416, 14], [472, 466, 16]].map(([x, y, r]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r={r} className="fatblob" />
              <circle cx={x - 4} cy={y - 3} r="4" className="soap" />
              <circle cx={x + 6} cy={y + 4} r="3" className="soap" />
            </g>
          ))}
          <text x="40" y="684" className="callout">Lipase splits fat round the gland; fatty</text>
          <text x="40" y="710" className="callout">acids bind calcium as soaps (fat necrosis)</text>
        </g>
        <g {...L("necrosis")}>
          <path d="M418,394 c10,-14 34,-10 38,4 c4,14 -20,22 -32,16 c-8,-4 -10,-12 -6,-20 Z" className="necrotic" />
          <path d="M486,376 c8,-10 28,-8 30,4 c2,12 -16,16 -26,12 c-6,-4 -8,-10 -4,-16 Z" className="necrotic" />
          <ellipse cx="506" cy="470" rx="46" ry="22" className="collection" />
          <path d="M300,662 L490,494" className="leader rose" />
          <text x="40" y="684" className="callout">Dead tissue (necrosis) and fluid collect</text>
          <text x="40" y="710" className="callout">over days to weeks; may become infected</text>
        </g>
      </g>

      {/* ───────── Panel B: cell scale ───────── */}
      <g data-layer="panel-b" className={panel("B")}>
        <rect x="600" y="20" width="580" height="380" rx="14" className="frame" />
        <text x="620" y="56" className="ptitle">B · Cell</text>
        <text x="620" y="80" className="psub">One acinus (cells round a lumen), from the circle in A</text>

        <g data-layer="anatomy-b">
          <path d="M830,104 L1160,104" className="duct thin" />
          <ellipse cx="760" cy="104" rx="72" ry="12" className="lumen" />
          <path d="M712,118 L650,132 L628,330 L682,330 Z" className="cell faint" />
          <path d="M808,118 L870,132 L892,330 L838,330 Z" className="cell faint" />
          <path d="M718,116 L802,116 L832,330 L688,330 Z" className="cell" />
          <circle cx="760" cy="292" r="22" className="nucleus" />
          <circle cx="656" cy="292" r="14" className="nucleus faint" />
          <circle cx="864" cy="292" r="14" className="nucleus faint" />
        </g>
        <g data-layer="labels-b" className="labels" aria-hidden="true">
          <text x="960" y="92" className="small">to the pancreatic duct</text>
                  </g>

        <g {...L("granules")}>
          {granules.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="9" className="granule" />
          ))}
          <path d="M902,152 L800,170" className="leader" />
          <text x="910" y="146" className="note">Granules store</text>
          <text x="910" y="170" className="note">trypsinogen, off</text>
        </g>
        <g {...L("activation")}>
          {granules.map(([x, y], i) =>
            activated.has(i) ? (
              <g key={i}>
                <circle cx={x} cy={y} r="10" className="trypsin" />
                <path d={`M${x - 5},${y} L${x + 5},${y} M${x},${y - 5} L${x},${y + 5}`} className="spark" />
              </g>
            ) : null,
          )}
          <circle cx="752" cy="236" r="9" className="lysosome" />
          <path d="M752,226 L754,208" className="force dashed" />
          <text x="910" y="208" className="callout">Trypsin forms too</text>
          <text x="910" y="232" className="callout">early, in the cell</text>
          <text x="910" y="254" className="tiny">sequence debated</text>
        </g>
        <g {...L("cascade")}>
          {[[726, 230], [784, 236], [806, 212], [722, 256], [796, 260]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x},${y - 7} L${x + 7},${y} L${x},${y + 7} L${x - 7},${y} Z`} className="enzyme" />
          ))}
          <text x="910" y="282" className="callout">Switches on lipase,</text>
          <text x="910" y="306" className="callout">elastase, PLA₂</text>
        </g>
        <g {...L("injury")}>
          <path d="M718,116 L802,116 L832,330 L688,330 Z" className="broken" />
          {[[640, 352], [880, 356], [614, 250]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="13" className="neutrophil" />
              <path d={`M${x - 6},${y - 2} q3,-6 6,0 q3,6 6,0`} className="lobes" />
            </g>
          ))}
          <text x="910" y="336" className="callout">Cells break;</text>
          <text x="910" y="360" className="callout">neutrophils arrive</text>
        </g>
        <g {...L("leakout")}>
          {[[730, 350], [770, 364], [810, 350]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x},${y - 7} L${x + 7},${y} L${x},${y + 7} L${x - 7},${y} Z`} className="enzyme" />
          ))}
          <path d="M770,372 L770,476" markerEnd={arrowRose} className="force" />
          <text x="784" y="394" className="tiny">enzymes to blood</text>
        </g>
        <g {...L("cytokine")}>
          {[[730, 352], [770, 368], [810, 354]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x},${y - 8} L${x + 8},${y + 6} L${x - 8},${y + 6} Z`} className="cyto" />
          ))}
          <path d="M770,376 L770,476" markerEnd={arrowRose} className="force" />
          <text x="784" y="394" className="tiny">cytokines to blood</text>
        </g>
      </g>

      {/* ───────── Panel C: body scale ───────── */}
      <g data-layer="panel-c" className={panel("C")}>
        <rect x="600" y="420" width="580" height="320" rx="14" className="frame" />
        <text x="620" y="456" className="ptitle">C · Body</text>
        <text x="760" y="456" className="psub">A small blood vessel anywhere in the body</text>

        <g data-layer="anatomy-c">
          <rect x="620" y="484" width="540" height="64" className="vessel" />
          <path d="M620,484 L1160,484" className="wall" />
          <path d="M620,548 L1160,548" className="wall" />
          {[660, 750, 850, 950, 1050, 1130].map((x) => (
            <ellipse key={x} cx={x} cy="516" rx="16" ry="9" className="rbc" />
          ))}
          <path d="M1080,474 L1150,474" markerEnd={arrow} className="flow" />
          {/* organs, faint until involved */}
          <path d="M660,668 c-14,-18 6,-34 20,-20 c14,-14 34,2 20,20 l-20,22 Z" className="organ" />
          <path d="M832,640 c-18,4 -26,40 -18,56 c8,10 22,2 22,-16 Z M852,640 c18,4 26,40 18,56 c-8,10 -22,2 -22,-16 Z" className="organ" />
          <path d="M992,646 c-16,0 -22,24 -14,40 c6,10 20,8 20,-6 c0,-8 -6,-10 -6,-16 c0,-8 8,-10 6,-18 Z M1036,646 c16,0 22,24 14,40 c-6,10 -20,8 -20,-6 c0,-8 6,-10 6,-16 c0,-8 -8,-10 -6,-18 Z" className="organ" />
        </g>
        <g data-layer="labels-c" className="labels" aria-hidden="true">
          <text x="1060" y="470" className="small">blood flow</text>
          <text x="660" y="726" className="small" textAnchor="middle">Heart</text>
          <text x="842" y="726" className="small" textAnchor="middle">Lungs</text>
          <text x="1014" y="726" className="small" textAnchor="middle">Kidneys</text>
        </g>

        <g {...L("ca-normal")}>
          {[700, 800, 900, 1000, 1100].map((x) => (
            <circle key={x} cx={x} cy="538" r="4.5" className="ca" />
          ))}
        </g>
        <g {...L("ca-low")}>
          {[800, 1000].map((x) => (
            <circle key={x} cx={x} cy="538" r="4.5" className="ca" />
          ))}
          <text x="620" y="614" className="callout">Fewer free Ca²⁺ in blood</text>
        </g>
        <g {...L("enzymes")}>
          {[704, 900, 1090].map((x, i) => (
            <path key={x} d={`M${x},${505 + i * 6} l7,7 l-7,7 l-7,-7 Z`} className="enzyme" />
          ))}
          <text x="620" y="614" className="callout">Lipase, amylase in blood</text>
        </g>
        <g {...L("cytokine-c")}>
          {[700, 900, 1100].map((x) => (
            <path key={x} d={`M${x},${500} l8,14 l-16,0 Z`} className="cyto" />
          ))}
          <text x="620" y="614" className="callout">Cytokines in all vessels</text>
        </g>
        <g {...L("leak")}>
          <path d="M880,548 L1160,548" className="wall-gap" />
          {[900, 960, 1020, 1080, 1140].map((x) => (
            <g key={x}>
              <path d={`M${x},552 L${x},568`} markerEnd={arrow} className="flow" />
              <path d={`M${x},574 c-6,8 -6,14 0,14 c6,0 6,-6 0,-14 Z`} className="drop" />
            </g>
          ))}
          <text x="900" y="614" className="callout">Plasma leaks out</text>
        </g>
        <g {...L("heart")}>
          <path d="M660,668 c-14,-18 6,-34 20,-20 c14,-14 34,2 20,20 l-20,22 Z" className="organ-comp" />
          <path d="M708,662 l8,0 l4,-10 l6,20 l4,-10 l10,0" className="pulse" />
          <text x="708" y="690" className="callout comp">faster</text>
        </g>
        <g {...L("organs")}>
          <path d="M832,640 c-18,4 -26,40 -18,56 c8,10 22,2 22,-16 Z M852,640 c18,4 26,40 18,56 c-8,10 -22,2 -22,-16 Z" className="organ-fail" />
          <path d="M992,646 c-16,0 -22,24 -14,40 c6,10 20,8 20,-6 c0,-8 -6,-10 -6,-16 c0,-8 8,-10 6,-18 Z M1036,646 c16,0 22,24 14,40 c-6,10 -20,8 -20,-6 c0,-8 6,-10 6,-16 c0,-8 -8,-10 -6,-18 Z" className="organ-fail" />
          <text x="1060" y="680" className="callout">Organs</text>
          <text x="1060" y="704" className="callout">failing</text>
        </g>
      </g>
    </svg>
  );
}
