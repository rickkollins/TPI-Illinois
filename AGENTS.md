<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Website architecture
- Keep original public content in a static, sanitized content collection and render dedicated content routes; this preserves full source wording without live scraping.
- Shared navigation, relocation announcement, and footer belong in SiteShell around the root Outlet; all pages share consistent contact and location access.
- Reuse original Google Maps embeds and external payment/contact destinations; do not invent payment processing or claim an inquiry was delivered.

## App emails
- Use the managed server-only email template registry and synchronous sender; delivery state is managed by Lovable, not project tables or queues.
- Contact form POST validates and rate-limits input, sends its fixed office-inquiry template server-side, and shows success only after accepted delivery; inquiries are email-only and not stored.
- Entities compatibility aliases must match exact imports; modern decode/escape subpaths resolve independently so legacy email support does not break newer parsers.
