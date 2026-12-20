/**
 * Craved's independent service boundary.
 * Identity and community are separate services; the browser never receives service secrets.
 */
export type CravedProfile = {
  id: string;
  displayName: string;
  bio?: string;
  interests: string[];
  presence?: 'online' | 'recent' | 'hidden';
  neighborhood?: string;
};

export type MutualSignal = {
  id: string;
  fromProfileId: string;
  toProfileId: string;
  state: 'pending' | 'mutual' | 'declined' | 'withdrawn';
};

export type CommunityEvent = {
  id: string;
  title: string;
  startsAt: string;
  neighborhood: string;
  description?: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: { 'content-type': 'application/json', ...(init?.headers ?? {}) }
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    throw new Error(detail.message ?? `Craved request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export const identity = {
  status: () => request<{ configured: boolean }>('/api/identity/status'),
  register: (input: { email: string; password: string; consentVersion: string }) =>
    request<{ userId: string }>('/api/identity/register', { method: 'POST', body: JSON.stringify(input) }),
  signIn: (input: { email: string; password: string }) =>
    request<{ userId: string }>('/api/identity/session', { method: 'POST', body: JSON.stringify(input) })
};

export const community = {
  status: () => request<{ configured: boolean }>('/api/community/status'),
  discover: (filters?: { interest?: string; presence?: string }) =>
    request<CravedProfile[]>(`/api/community/discover${filters ? `?${new URLSearchParams(filters as Record<string, string>) }` : ''}`),
  sendSignal: (profileId: string) =>
    request<MutualSignal>('/api/community/signals', { method: 'POST', body: JSON.stringify({ profileId }) }),
  events: () => request<CommunityEvent[]>('/api/community/events')
};
