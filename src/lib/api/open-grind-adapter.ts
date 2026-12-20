/**
 * Compatibility boundary for Open Grind's reusable REST transport.
 *
 * Open Grind's current transport is implemented through Tauri's native invoke
 * bridge and MessagePack. Craved is a web app, so it accepts a compatible
 * transport as an injected dependency instead of importing Tauri-only modules.
 *
 * Craved owns identity, consent, profiles, signals and community data. An
 * external provider identifier is never a Craved account identifier.
 */
export type OpenGrindRestResponse = {
  status: number;
  assertOk(): void;
  json(): unknown;
};

export type OpenGrindTransport = {
  fetchRest(
    path: string,
    options?: { method?: string; body?: unknown }
  ): Promise<OpenGrindRestResponse>;
};

export type OpenGrindProfile = {
  profileId?: string;
  displayName?: string;
  about?: string;
  tags?: string[];
  lastActive?: string;
};

export type CravedExternalProfile = {
  provider: 'open-grind';
  providerProfileId: string;
  displayName: string;
  bio: string;
  interests: string[];
  lastActiveAt?: string;
};

export function mapOpenGrindProfile(profile: OpenGrindProfile): CravedExternalProfile {
  if (!profile.profileId) throw new Error('Open Grind profile is missing its provider identifier.');
  return {
    provider: 'open-grind',
    providerProfileId: profile.profileId,
    displayName: profile.displayName?.trim() || 'Community member',
    bio: profile.about?.trim() || '',
    interests: Array.isArray(profile.tags) ? profile.tags.filter((tag): tag is string => typeof tag === 'string') : [],
    lastActiveAt: profile.lastActive
  };
}

export function createOpenGrindAdapter(
  transport: OpenGrindTransport,
  profilePath: (providerProfileId: string) => string
) {
  return {
    async getProfile(providerProfileId: string) {
      const response = await transport.fetchRest(profilePath(providerProfileId));
      response.assertOk();
      const payload = response.json();
      if (!payload || typeof payload !== 'object') throw new Error('Open Grind returned an invalid profile payload.');
      return mapOpenGrindProfile(payload as OpenGrindProfile);
    }
  };
}
