# Craved

**Your world. Your people. Your way.**

Craved is a consent-first space for queer connection and community. It is designed around mutual signals, approximate presence, privacy by default, and real-world belonging.

## Visual walkthrough

![Home page with the "Find your kind of people" hero and the three product principles](docs/walkthrough/01-home.png)
Home: the landing page, with entry points to join or explore and the mutual, approximate-location and community principles.

![Discover grid of illustrative preview profiles with one signal previewed](docs/walkthrough/02-discover.png)
Discover: filterable grid of illustrative preview profiles; "Preview signal" was clicked on the first card (no signal is sent).

![Around you neighborhood map showing approximate presence only](docs/walkthrough/03-around-you.png)
Around you: an illustrative neighborhood view with approximate presence only; no device location is requested.

![Community page listing preview gatherings with one marked as interested](docs/walkthrough/04-community.png)
Community: preview gathering listings; "I'm interested" was toggled on one (RSVPs are not stored until Craved Community is connected).

![Messages page empty state explaining that only mutual signals open a conversation](docs/walkthrough/05-messages.png)
Messages: the empty inbox state, since a conversation only opens after a mutual signal.

![BiWing page with a typed prompt and the concept-preview response](docs/walkthrough/06-biwing.png)
BiWing (at `/biwing`): a prompt typed in and the built-in concept-preview reply; no prompt is sent to an AI service.

![Safety and consent page with mutual signals, location privacy, block and report, and profile control](docs/walkthrough/07-safety.png)
Safety: the consent, location privacy, block/report and profile-control principles.

![Join Craved form filled with an example.com address and the consent box checked](docs/walkthrough/08-join.png)
Join: the onboarding preview form filled with a reserved example address; it creates no account because Craved Identity is not connected.

![Discover page on a 390px-wide mobile viewport with the bottom navigation bar](docs/walkthrough/09-mobile-discover.png)
Mobile: Discover at 390x844, with the stacked layout and bottom navigation.

Captured 2026-12-28 from the local dev server (`npx vite dev --port 5250`) with headless Microsoft Edge via Playwright, desktop at 1280x800 and mobile at 390x844. No identity or community services were configured, so every screen shows the built-in preview content.

## Product experience

- Responsive SvelteKit web application for desktop and mobile.
- Discovery, approximate neighborhood presence, community events, messages, onboarding, safety and BiWing support surfaces.
- Mutual-interest interaction model. One-sided interest never opens a conversation.
- No explicit content in discovery surfaces.
- Illustrative preview profiles and events are clearly labeled; they are not presented as live members or confirmed listings.

## Independent service architecture

Craved owns its identity and community systems. The Open Grind connector is an optional provider adapter only; it does not make an external account the source of truth for a Craved member.

- **Craved Identity**: registration, authentication, sessions, recovery and consent.
- **Craved Community**: profiles, discovery, mutual signals, conversations, events, blocks and reports.
- **Open Grind adapter**: typed compatibility boundary for an injected provider transport. Provider IDs remain namespaced and separate from Craved user IDs.

See [docs/architecture.md](docs/architecture.md) for ownership boundaries and required service configuration.

### Server environment

Set these server-only values in Vercel (never expose secrets to the browser):

- `CRAVED_IDENTITY_API_URL`
- `CRAVED_IDENTITY_API_SECRET`
- `CRAVED_COMMUNITY_API_URL`
- `CRAVED_COMMUNITY_API_SECRET`

The SvelteKit API routes proxy allowlisted identity and community operations to their independent services. Status routes expose only whether each service is configured. The UI intentionally does not pretend that account creation, durable community data, moderation or provider requests are live before their services are connected.

## Stack

- SvelteKit + TypeScript
- Vite
- Vercel adapter
- Responsive CSS design system

## Develop

```bash
npm install
npm run dev
```

Run checks:

```bash
npm run check
npm run build
```

## Deploy

Connect this repository to Vercel. The project already uses `@sveltejs/adapter-vercel`. Configure the four server-only environment variables above after deploying the independent Identity and Community services.

## Product principles

1. **Consent first**: mutual signals only.
2. **Privacy by default**: approximate location, no exact distance, no trackers.
3. **Autonomy**: AI may suggest language; it never sends signals or messages for a member.
4. **Safety is product behavior**: block/report and visibility controls must be enforced server-side.
5. **Community-owned identity**: Craved accounts and data remain independent of optional provider integrations.
