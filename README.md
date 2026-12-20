# Craved

**Your world. Your people. Your way.**

Craved is a consent-first space for queer connection and community. It is designed around mutual signals, approximate presence, privacy by default, and real-world belonging.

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
