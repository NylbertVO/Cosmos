import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import type { CelestialBody } from "../data/solarSystem";

interface Props {
  body: CelestialBody;
  onClose: () => void;
}

export function InfoPanel({ body, onClose }: Props) {
  const rows: [string, string][] = [
    ["Type", body.type],
    ["Diameter", body.facts.diameter],
    ["Mean distance from Sun", body.facts.distance],
    ["Orbital period", body.facts.orbitalPeriod],
  ];
  return (
    <aside
      key={body.id}
      aria-label={`${body.name} information`}
      aria-live="polite"
      className="glass panel-enter pointer-events-auto flex max-h-[42vh] flex-col overflow-hidden rounded-lg md:max-h-[calc(100vh-10rem)]"
    >
      <header className="flex items-start justify-between gap-4 border-b border-border px-5 pt-4 pb-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">Target locked</p>
          <h2 className="truncate font-display text-3xl font-semibold text-foreground">{body.name}</h2>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close information panel" className="icon-btn mt-1 shrink-0">
          <X className="h-4 w-4" />
        </Button>
      </header>
      <div className="overflow-y-auto px-5 py-4">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
          {rows.map(([k, v]) => (
            <div key={k} className={k === "Type" ? "col-span-2" : ""}>
              <dt className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{k}</dt>
              <dd className="mt-0.5 text-sm text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 space-y-3">
          {body.facts.highlights.map((h) => (
            <li key={h} className="border-l-2 border-primary/60 pl-3 text-sm leading-relaxed text-foreground/90">{h}</li>
          ))}
        </ul>
        <div className="mt-5 border-t border-border pt-3">
          <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Sources</p>
          <ul className="mt-1 space-y-1">
            {body.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer" className="text-xs text-primary underline-offset-4 hover:underline">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
