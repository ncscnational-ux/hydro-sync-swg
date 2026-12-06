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

## HydroSync rules
- Installation uses manifest-only home-screen support and root head metadata, with raster icons derived from the existing HydroMark paths; do not add an app-shell service worker without an offline request. Why: preserves the app flow and prevents stale preview caching.
- Demo and personal data share tables; `properties.demo_id` XOR `owner_id` scopes every row, and RLS allows writes only on owned, non-demo properties. Why: keeps demos read-only and real data isolated.
- Demo interactions (valves, pumps, alert resolve, maintenance) are session-only state in `dashboard-context.tsx`, never DB writes. Why: public demos must stay unchanged for every visitor.
- All totals, counts and charts derive from `readings`/`devices` via `src/lib/hydro/data.ts` helpers filtered by the date range. Why: no hardcoded statistics.
- Demo data ends at a fixed `DEMO_END` date; personal workspaces use today. Why: seeded 31-day history stays populated.
- Theming: palette sets `data-palette` on <html> with `--p1..--p4`; all semantic tokens derive from those in styles.css (`:root[data-palette]` / `:root.dark[data-palette]`). Mode and palette live in `HydroProvider`, saved to localStorage and `profiles.preferences` ({mode, palette}). Why: one token layer keeps every screen consistent across 4 palettes x 2 modes.
