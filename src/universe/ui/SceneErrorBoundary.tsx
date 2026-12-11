import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function SceneLoading() {
  return <div role="status" className="absolute inset-0 flex items-center justify-center bg-background text-muted-foreground"><p className="font-mono text-xs">Preparing the universe…</p></div>;
}

export class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    if (this.state.failed) return <SceneUnavailable />;
    return this.props.children;
  }
}

export function SceneUnavailable() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background px-6 text-center">
      <div className="max-w-sm">
        <p className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">Signal lost</p>
        <h2 className="mt-3 font-display text-2xl text-foreground">The 3D view couldn't start</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your browser or device may not support WebGL, or graphics acceleration is turned off. Try another browser or enable hardware acceleration.
        </p>
        <Button variant="outline" onClick={() => window.location.reload()} className="btn-enter mt-6 px-6 py-2.5 font-mono text-xs uppercase">
          Retry
        </Button>
      </div>
    </div>
  );
}
