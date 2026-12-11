<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- 3D universe code lives in src/universe (data/, lib/ plain TS, scene/ R3F, ui/ HUD); add new destinations via data/destinations.ts. Why: keeps expansion modular.
- Planet textures are procedural canvas textures (src/universe/lib/textures.ts). Why: no external asset failures.
- The / route is ssr:false because WebGL needs the browser.

- The default Explorer renders DeepSpaceScene; SolarExplorer is a secondary in-place destination. Why: keep deep-space navigation primary without duplicating routes.
- Deep-space destinations and factual/visualization copy are registered in data/destinations.ts; procedural distributions and input rules live in lib/deepSpace.ts. Why: keep science content and deterministic logic independent of rendering.
- Deep-space WebGL colors read global --space-* sRGB tokens after mount. Why: Three.js needs renderer-compatible colors while the UI remains token-themed.

- Deep-space camera inputs are enabled only after entry, and flight keys remain usable after destination buttons receive focus. Why: prevents hidden intro movement and keeps selection-to-flight navigation consistent.

- Solar camera controls are gated by entry state, and entry/loading timers clean up on unmount. Why: prevents hidden motion and delayed state updates during mode changes.
- Deep-space controls help uses the shared accessible Dialog; global flight and shortcut handlers ignore an open dialog. Why: keyboard help must not move the scene behind it.
