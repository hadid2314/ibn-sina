"use client";

import "@/components/patient3d/patient.css";
import type { PatientLook } from "@/content/gastro/plates/acute-pancreatitis";

/**
 * An original, stylised patient drawn in SVG. Posture, face, skin, breathing,
 * pulse and props change with the stage. Motion is CSS only (breathing, pulse,
 * sweat, a gentle 3D sway) and stops when paused or with reduced motion.
 * A teaching cartoon, not a clinical image.
 */
export default function Patient({ look, paused, label }: { look: PatientLook; paused?: boolean; label: string }) {
  const has = (p: PatientLook["props"][number]) => look.props.includes(p);
  const cls = ["patient", `pose-${look.pose}`, `face-${look.face}`, `skin-${look.skin}`, `breath-${look.breath}`, `pulse-${look.pulse}`, paused ? "is-paused" : ""].join(" ");

  return (
    <div className={cls}>
      <div className="patient-turn">
        <svg viewBox="0 0 320 380" role="img" aria-label={label}>
          <ellipse cx="160" cy="366" rx="120" ry="10" className="pt-shadow" />

          {has("drip") && (
            <g className="pt-drip" aria-hidden="true">
              <path d="M288,30 L288,360 M270,360 L306,360" className="pt-stand" />
              <rect x="272" y="40" width="32" height="48" rx="8" className="pt-bag" />
              <path d="M288,88 C288,170 270,230 236,262" className="pt-line" />
            </g>
          )}

          <g className="pt-body">
            {/* torso in a hospital gown */}
            <g className="pt-torso">
              <path d="M84,196 C92,170 124,160 160,160 C196,160 228,170 236,196 L252,370 L68,370 Z" className="pt-gown" />
              <path d="M140,162 L160,190 L180,162" className="pt-collar" />
              {[110, 150, 190, 130, 170, 210, 100, 140, 180, 220].map((x, i) => (
                <circle key={i} cx={x} cy={220 + (i % 3) * 46} r="3" className="pt-dot" />
              ))}
              {/* where the pain is */}
              {(look.pose !== "upright" || has("pain-back")) && <ellipse cx="160" cy="240" rx="34" ry="22" className="pt-pain" />}
              {has("pain-back") && (
                <g className="pt-painlines">
                  <path d="M186,296 C246,292 276,312 270,344" className="pt-arrow" markerEnd="url(#pt-arrowhead)" />
                  <path d="M134,296 C74,292 44,312 50,344" className="pt-arrow" markerEnd="url(#pt-arrowhead)" />
                  <text x="160" y="352" textAnchor="middle" className="pt-backlabel">to the back</text>
                </g>
              )}
            </g>

            {/* arms: at the sides, or holding the upper abdomen */}
            <g className="pt-arms-down">
              <path d="M88,200 C70,240 66,300 72,350" className="pt-arm" />
              <path d="M232,200 C250,240 254,300 248,350" className="pt-arm" />
            </g>
            <g className="pt-arms-clutch">
              <path d="M88,200 C66,250 90,276 138,252" className="pt-arm" />
              <path d="M232,200 C254,250 230,276 182,252" className="pt-arm" />
              <circle cx="142" cy="250" r="13" className="pt-hand" />
              <circle cx="178" cy="250" r="13" className="pt-hand" />
            </g>

            {/* head */}
            <g className="pt-head">
              <rect x="146" y="138" width="28" height="30" rx="8" className="pt-skin" />
              <circle cx="160" cy="104" r="48" className="pt-skin" />
              <path d="M114,96 C114,56 206,50 206,96 C198,78 170,70 150,76 C134,80 120,86 114,96 Z" className="pt-hair" />
              <circle cx="112" cy="108" r="8" className="pt-skin" />
              <circle cx="208" cy="108" r="8" className="pt-skin" />

              <g className="f-calm">
                <circle cx="143" cy="106" r="4.5" className="pt-ink" />
                <circle cx="177" cy="106" r="4.5" className="pt-ink" />
                <path d="M146,128 Q160,138 174,128" className="pt-line-ink" />
              </g>
              <g className="f-uneasy">
                <path d="M134,94 L150,98 M186,94 L170,98" className="pt-line-ink" />
                <circle cx="143" cy="107" r="4.5" className="pt-ink" />
                <circle cx="177" cy="107" r="4.5" className="pt-ink" />
                <path d="M148,131 L172,131" className="pt-line-ink" />
              </g>
              <g className="f-wince">
                <path d="M134,92 L152,100 M186,92 L168,100" className="pt-line-ink" />
                <path d="M136,108 L150,104 L136,100 M184,108 L170,104 L184,100" className="pt-line-ink" />
                <path d="M144,132 L150,127 L156,133 L162,127 L168,133 L174,128" className="pt-line-ink" />
              </g>
              <g className="f-nausea">
                <path d="M136,104 Q143,100 150,104 M170,104 Q177,100 184,104" className="pt-line-ink" />
                <path d="M146,132 Q153,127 160,132 Q167,137 174,132" className="pt-line-ink" />
                <ellipse cx="132" cy="120" rx="9" ry="6" className="pt-green" />
                <ellipse cx="188" cy="120" rx="9" ry="6" className="pt-green" />
              </g>
              <g className="f-unwell">
                <path d="M136,96 L150,100 M184,96 L170,100" className="pt-line-ink" />
                <path d="M137,108 Q143,112 149,108 M171,108 Q177,112 183,108" className="pt-line-ink" />
                <ellipse cx="160" cy="132" rx="7" ry="5" className="pt-ink" />
              </g>
              <g className="f-grave">
                <path d="M136,108 L150,108 M170,108 L184,108" className="pt-line-ink" />
                <ellipse cx="160" cy="132" rx="5" ry="4" className="pt-ink" />
              </g>
              <circle cx="134" cy="122" r="9" className="pt-flush" />
              <circle cx="186" cy="122" r="9" className="pt-flush" />

              {has("oxygen") && (
                <g aria-hidden="true">
                  <path d="M138,116 C138,108 182,108 182,116 L178,142 C170,150 150,150 142,142 Z" className="pt-mask" />
                  <path d="M178,140 C210,160 236,200 236,262" className="pt-line" />
                </g>
              )}
              {has("sweat") && (
                <g className="pt-sweat" aria-hidden="true">
                  <path d="M120,78 c-5,8 -5,13 0,13 c5,0 5,-5 0,-13 Z" />
                  <path d="M202,70 c-5,8 -5,13 0,13 c5,0 5,-5 0,-13 Z" />
                </g>
              )}
            </g>

            {has("bowl") && <path d="M114,298 C114,330 206,330 206,298 Z" className="pt-bowl" />}
            {has("thermometer") && (
              <g aria-hidden="true">
                <rect x="214" y="96" width="44" height="12" rx="6" className="pt-therm" transform="rotate(-20 214 102)" />
                <circle cx="258" cy="86" r="8" className="pt-therm-bulb" />
              </g>
            )}
          </g>

          {/* pulse */}
          <g className="pt-heart" transform="translate(28 40)" aria-hidden="true">
            <path d="M0,10 C-12,-6 -28,6 -14,22 L0,36 L14,22 C28,6 12,-6 0,10 Z" />
          </g>
          <text x="10" y="96" className="pt-small">pulse</text>

          <defs>
            <marker id="pt-arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--rose)" />
            </marker>
          </defs>
        </svg>
      </div>
      {look.tags.length > 0 && (
        <ul className="patient-tags">
          {look.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
