/**
 * Compatibility boundary for reusable Open Grind API transports.
 *
 * Craved owns identity, consent, profiles, signals and community data. This adapter
 * deliberately does not make a Grindr account the source of truth for Craved identity.
 * Inject an existing Open Grind transport when an explicitly authorized integration
 * is configured; keep provider credentials on the server.
 */
export type OpenGrindTransport = {
  request<T>(path: string, options?: { method?: string; body?: unknown }): Promise<T>;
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

export function createOpenGrindAdapter(transport: OpenGrindTransport) {
  return {
    async getProfile(providerProfileId: string) {
      const result = await transport.request<OpenGrindProfile>(`/profiles/${encodeURIComponent(providerProfileId)}`);
      return mapOpenGrindProfile(result);
    }
  };
}
