// Hosts (including any non-default port) the app is served from. Cloudflare also routes the
// alternate HTTPS ports (8443, 2053, …) of a proxied hostname to the Worker, so requests to
// those must be rejected before they reach Better Auth, which refuses unknown hosts.
export const allowedHosts = ['veo.justmax.xyz', 'veo.maxstue2304-aaa.workers.dev', 'localhost:5173'];

export function isAllowedRequestHost(request: Request) {
  return allowedHosts.includes(new URL(request.url).host.toLowerCase());
}

export function misdirectedRequestResponse() {
  return new Response('Misdirected Request', { status: 421 });
}
