# Craved service architecture

Craved is an independent product. Open Grind is treated as a reusable provider/API integration boundary, not as Craved's identity system or community database.

## Ownership boundaries

- **Craved Identity** owns account registration, authentication, sessions, recovery, consent records and account lifecycle.
- **Craved Community** owns profiles, visibility, discovery, mutual signals, conversations, events, blocks and reports.
- **Open Grind adapter** is an optional provider connector. Provider IDs are namespaced and never become Craved user IDs.
- **Craved web** talks only to Craved endpoints. Provider credentials remain server-side.

## Open Grind compatibility

The upstream Open Grind REST transport is currently implemented through Tauri's native `invoke` bridge and MessagePack. That native transport cannot be imported directly into a browser-only SvelteKit app. Craved therefore preserves the transport contract as an injected adapter: a compatible transport supplies `fetchRest`, and the integration supplies the provider-version-specific profile path. No undocumented provider endpoint is guessed or hardcoded.

The adapter maps provider profile data into a Craved-owned external-profile shape. It does not authenticate a Craved member, create a Craved profile, or grant permission to message anyone.

## Independent services

Configure these server-only values in the deployment environment:

- `CRAVED_IDENTITY_API_URL`
- `CRAVED_IDENTITY_API_SECRET`
- `CRAVED_COMMUNITY_API_URL`
- `CRAVED_COMMUNITY_API_SECRET`

The SvelteKit API routes proxy allowlisted identity and community operations to these separate services. Status endpoints expose only whether each service is configured. They never return secret values.

## Consent and privacy invariants

1. A one-sided signal never creates a conversation.
2. Exact coordinates and exact distance are not exposed in discovery.
3. Profile visibility is explicit and revocable.
4. Block/report controls must be enforced by Community, not only hidden in the UI.
5. AI assistance may draft or suggest; it cannot send signals or messages on a member's behalf.
6. Provider identity is never treated as Craved identity.

## Current implementation status

The repository includes the responsive SvelteKit UI, typed browser service contracts, independent service health endpoints, allowlisted server-side proxies and an Open Grind transport adapter boundary. Real registration, durable community storage, moderation operations and live provider requests require the corresponding independent services and a compatible authorized provider transport to be configured. The preview screens intentionally label illustrative content rather than presenting mock records as real members or events.
