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

- Public navigation destinations have individual route files; share only presentation in `src/components/information-page.tsx` so TanStack can generate typed links without casts.

- The public WhatsApp catalog lives in src/lib/catalog.ts with CDN asset pointers; never call Shopify or offer browser checkout, since orders are handled through manual WhatsApp links.
- Render supplied legal copy as plain text blocks from src/lib/legal-document.ts; keep the confirmed legal identity separate from the storefront brand.

- CustomerAuth owns the single root auth subscription; customer profile reads and updates use the existing owner-only profiles policies, never editable metadata for roles.
- Customer registration uses real email credentials with confirmation and optional display_name; never auto-confirm or grant admin roles during public signup.

- ShoppingCart owns temporary in-memory cart state at the root so navigation shares selections without storing personal data. Cart calculations and manual WhatsApp order serialization live in src/lib/cart.ts; never create Shopify carts or take online payments.

- Contact submissions use the shared contactMessageSchema for browser and server validation; submitContactMessage stores them in private contact_messages and notifies the project owner idempotently, never exposing public reads or visitor data in logs.
