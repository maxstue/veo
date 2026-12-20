import { describe, expect, it } from 'vite-plus/test';

import { isAllowedRequestHost, misdirectedRequestResponse } from './allowed-hosts';

describe('isAllowedRequestHost', () => {
  it.each([
    'https://veo.justmax.xyz/',
    'https://veo.justmax.xyz:443/teams',
    'https://VEO.justmax.xyz/auth',
    'https://veo.maxstue2304-aaa.workers.dev/',
    'http://localhost:5173/sessions/join/abc',
  ])('accepts %s', (url) => {
    expect(isAllowedRequestHost(new Request(url))).toBe(true);
  });

  it.each([
    'https://veo.justmax.xyz:8443/actuator/env',
    'https://veo.justmax.xyz:2053/',
    'https://other.example/',
    'http://localhost:4173/',
  ])('rejects %s', (url) => {
    expect(isAllowedRequestHost(new Request(url))).toBe(false);
  });
});

describe('misdirectedRequestResponse', () => {
  it('answers with 421 Misdirected Request', () => {
    expect(misdirectedRequestResponse().status).toBe(421);
  });
});
