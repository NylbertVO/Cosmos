import { Button } from "@/components/ui/button";
import { ALL_BODIES } from "../data/solarSystem";


interface Props {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function NavPanel({ selectedId, onSelect }: Props) {
  return (
    <nav aria-label="Celestial objects" className="glass pointer-events-auto rounded-lg p-2 md:p-3">
      <p className="hidden px-2 pb-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase md:block">
        Solar System
      </p>
      <ul className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
        {ALL_BODIES.map((b, i) => {
          const active = selectedId === b.id;
          return (
            <li key={b.id} className="shrink-0">
              <Button
                variant="ghost"
                onClick={() => onSelect(b.id)}
                aria-pressed={active}
                aria-keyshortcuts={String(i)}
                className={`nav-item flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${active ? "is-active" : ""}`}
              >
                <span className="hidden w-3 font-mono text-[10px] text-muted-foreground md:inline">{i}</span>
                <span className="planet-dot" data-body={b.id} aria-hidden />
                <span>{b.name}</span>
              </Button>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 hidden border-t border-border px-2 pt-2 md:block">
        <p className="font-mono text-[10px] leading-relaxed tracking-[0.2em] text-muted-foreground/70 uppercase">
          Our celestial neighborhood
        </p>
      </div>
    </nav>
  );
}
