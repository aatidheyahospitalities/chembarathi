/**
 * Entry point on Cloudflare. It runs the Next.js worker and decides what
 * Cloudflare may keep in the cache that sits in front of it (`cache` in
 * wrangler.jsonc). A page served from that cache uses no processing time,
 * which matters because the free plan allows only 10 ms per request.
 *
 * - Pages stay fresh for as long as the page's own `revalidate` says. After
 *   that visitors still get the saved copy while a new one is made, so an edit
 *   in Contentful shows up by itself. If making it fails, the old copy stays.
 * - Next.js sends `s-maxage`, which switches that behaviour off, so the time is
 *   copied into `max-age` on a header only Cloudflare reads.
 * - Every deploy starts with an empty cache.
 */
import worker from './.open-next/worker.js';

export * from './.open-next/worker.js';

const MONTH = 60 * 60 * 24 * 30;
const DAY = 60 * 60 * 24;
const EDGE = 'Cloudflare-CDN-Cache-Control';

function edgePolicy(request, response) {
  // GET only: Cloudflare files HEAD and GET under one key.
  if (request.method !== 'GET') return 'no-store';
  if (response.status !== 200 || response.headers.has('Set-Cookie')) {
    return 'no-store';
  }

  const own = response.headers.get('Cache-Control') ?? '';
  if (!own || /no-store|private|no-cache/i.test(own)) return 'no-store';

  const type = response.headers.get('Content-Type') ?? '';
  const isPageData = type.includes('text/x-component');
  const isPage = type.includes('text/html');

  if (isPage || isPageData) {
    // The same address can return a page or its data, depending on the request
    // headers. Only keep a page under its plain address, and data under an
    // address carrying `_rsc`, so one can never be served in place of the other.
    const hasRscParam = new URL(request.url).searchParams.has('_rsc');
    const wantsData = request.headers.get('RSC') === '1';
    if (isPage && (hasRscParam || wantsData)) return 'no-store';
    if (isPageData && !(hasRscParam && wantsData)) return 'no-store';
  }

  const shared = /s-maxage=(\d+)/i.exec(own);
  // Photos and files already carry a max-age of their own.
  if (!shared) return null;

  const fresh = Math.min(Number(shared[1]), MONTH);
  return `public, max-age=${fresh}, stale-while-revalidate=${MONTH}, stale-if-error=${MONTH}`;
}

/** Resized photos leave Next.js with no caching header at all. */
function isPhoto(request, response) {
  return (
    request.method === 'GET' &&
    response.status === 200 &&
    new URL(request.url).pathname === '/_next/image' &&
    (response.headers.get('Content-Type') ?? '').startsWith('image/')
  );
}

export default {
  async fetch(request, env, ctx) {
    const response = await worker.fetch(request, env, ctx);
    if (response.status === 101) return response;

    if (isPhoto(request, response)) {
      const photo = new Response(response.body, response);
      photo.headers.set('Cache-Control', `public, max-age=${DAY}`);
      photo.headers.set(EDGE, `public, max-age=${MONTH}`);
      // The format (WebP or JPEG) follows what the browser says it can read.
      photo.headers.set('Vary', 'Accept');
      return photo;
    }

    const policy = edgePolicy(request, response);
    if (!policy) return response;

    const out = new Response(response.body, response);
    out.headers.set(EDGE, policy);
    return out;
  },
};
