import { forces, type PlateState } from "@/content/renal/lesson";

/** Qualitative bar diagram of the Starling forces. Arbitrary units, not measurements. */
export default function ForceBalance({ state }: { state: PlateState }) {
  const f = forces[state];
  const net = f.push - f.back - f.pull;
  const max = forces.healthy.push;
  const rows = [
    { key: "push", label: "Push out: capillary blood pressure", value: f.push, cls: "bar-push" },
    { key: "back", label: "Push back: pressure in Bowman’s space", value: f.back, cls: "bar-back" },
    { key: "pull", label: "Pull back: plasma proteins", value: f.pull, cls: "bar-pull" },
    { key: "net", label: "Net filtration pressure", value: net, cls: "bar-net" },
  ];
  return (
    <figure className="forces" aria-labelledby="forces-cap">
      <figcaption id="forces-cap">Forces across the filter (qualitative, not to scale)</figcaption>
      <dl>
        {rows.map((r) => (
          <div key={r.key} className={`force-row ${r.cls}`} data-force={r.key}>
            <dt>{r.label}</dt>
            <dd>
              <span className="force-track">
                <span className="force-bar" style={{ width: `${(Math.max(0, r.value) / max) * 100}%` }} />
              </span>
              <span className="sr-only">
                {r.key === "net"
                  ? state === "healthy"
                    ? "normal"
                    : "reduced"
                  : (r.key === "push" && state === "loss") || (r.key === "back" && state === "obstruction")
                    ? "changed"
                    : "unchanged"}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
