# Domain language routing

The same Next.js deployment serves both public domains. The application reads
the request host before rendering and selects the initial locale accordingly:

| Domain | Initial locale |
| --- | --- |
| `skidpower.com` and `www.skidpower.com` | English |
| `skidpower.com.br` and `www.skidpower.com.br` | Portuguese |

No duplicated `/en` or `/pt` routes are required. Add both apex domains and
their `www` aliases to the same deployment in the hosting provider. An optional
registrar-level redirect from each `www` hostname to its respective apex keeps
one canonical URL without changing the selected language.

Visitors can still switch between PT, EN and ES in the header. That manual
choice is persisted in browser storage for the domain they are visiting.
