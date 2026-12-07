interface Env {
  ASSETS: Fetcher
}

const LINKS = [
  [
    'GitHub',
    'https://github.com/sadovnychyi',
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  ],
  [
    'LinkedIn',
    'https://linkedin.com/in/sadovnychyi',
    'M21.96 21.94h-4.12v-6.46c0-1.54-.03-3.52-2.15-3.52-2.15 0-2.48 1.68-2.48 3.41v6.57H9.09V8.66h3.96v1.81h.05c.55-1.04 1.9-2.15 3.91-2.15 4.18 0 4.95 2.75 4.95 6.33v7.29zM4.43 6.84c-1.33 0-2.39-1.07-2.39-2.4 0-1.32 1.07-2.39 2.39-2.39 1.32 0 2.39 1.07 2.39 2.39 0 1.32-1.07 2.4-2.39 2.4zm2.07 15.1H2.37V8.66h4.13v13.28z',
  ],
  [
    'Stack Overflow',
    'https://stackoverflow.com/users/1279005',
    'M15.725 0l-1.72 1.277 6.39 8.588 1.716-1.277L15.725 0zm-3.94 3.418l-1.369 1.644 8.225 6.85 1.369-1.644-8.225-6.85zm-3.15 4.465l-.905 1.94 9.702 4.517.904-1.94-9.701-4.517zm-1.85 4.86l-.44 2.093 10.473 2.201.44-2.092-10.473-2.203zM1.89 15.47V24h19.19v-8.53h-2.133v6.397H4.021v-6.396H1.89zm4.265 2.133v2.13h10.66v-2.13H6.154Z',
  ],
  [
    'X',
    'https://x.com/sadovnychyi',
    'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  ],
  [
    'Instagram',
    'https://instagram.com/sadovnychyi',
    'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z',
  ],
  [
    'Facebook',
    'https://facebook.com/sadovnychyid',
    'M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z',
  ],
  [
    'IMDb',
    'https://www.imdb.com/user/ur22646872',
    'M4.33 5.19v13.62H1V5.19h3.33zM16.11 5.19v13.62H13.2v-9.2l-1.17 9.2H9.95l-1.22-8.99-.01 8.99H5.8V5.19h4.32c.13.83.26 1.79.4 2.91l.47 3.46.77-6.37h4.34zM21.68 7.65c.13.07.21.2.25.38.05.18.06.58.06 1.19v5.28c0 .9-.06 1.46-.17 1.66-.11.21-.4.31-.88.31V7.53c.36 0 .6.04.74.13zm-.04 11.16c.8 0 1.4-.05 1.79-.14.4-.09.74-.25 1-.49.27-.23.46-.55.57-.97.11-.41.18-1.23.18-2.45v-4.78c0-1.29-.05-2.16-.13-2.6-.07-.44-.25-.84-.55-1.19-.3-.37-.73-.61-1.3-.78-.56-.15-1.49-.24-3.1-.24h-2.49v13.62h4.03zM30.94 15.52c0 .65-.03 1.07-.1 1.24-.06.18-.33.26-.53.26-.19 0-.33-.09-.39-.25-.07-.16-.11-.55-.11-1.15v-3.6c0-.61.03-1 .1-1.15.06-.15.19-.23.38-.23.2 0 .47.08.54.26.07.18.11.55.11 1.12v3.5zm-4.33-10.32v13.62h3l.2-.86c.27.35.57.61.9.79.32.16.81.25 1.19.25.53 0 .99-.14 1.37-.44.38-.29.63-.64.73-1.04.1-.4.16-1 .16-1.82v-3.82c0-.82-.02-1.35-.06-1.61-.03-.25-.13-.51-.3-.78-.18-.26-.43-.46-.75-.62-.32-.14-.7-.21-1.15-.21-.38 0-.87.09-1.2.24-.32.16-.62.41-.89.74V5.19h-3.2z',
    '0 0 36 24',
  ],
  [
    'Steam',
    'https://steamcommunity.com/id/sadovnychyi',
    'M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z',
  ],
  [
    'Nomads',
    'https://nomads.com/@sadovnychyi',
    'M3 5.6L9 2l6 3.6L21 2v16.4L15 22l-6-3.6L3 22V5.6zm6-.8v10.8l6 3.6V8.4L9 4.8z',
  ],
] as const

const CLI_UA = /^(curl|wget|httpie|fetch|xh)\b/i

const EMAIL_BLOCKS = [
  '  █   ▀ ▄▀▀▀▄   █       ▀ ▄█▄          ',
  '  █▀█ █ █ █▀█ █▀█ █▀▄▀█ █  █    █▀▀ █▀█',
  '  ▀ ▀ ▀  ▀▀▀▀ ▀▀▀ ▀ ▀ ▀ ▀  ▀▀ ▀ ▀   ▀▀▀',
]

const ANSI_CARD = [
  '',
  '  \x1b[1mdmit.ro\x1b[0m  \x1b[2m— Dmytro Sadovnychyi\x1b[0m',
  '  \x1b[2m─────────────────────────────────────────────\x1b[0m',
  ...LINKS.map(
    ([label, href]) => `  \x1b[32m${label.padEnd(16)}\x1b[0m ${href}`,
  ),
  '',
  ...EMAIL_BLOCKS.map(line => `\x1b[2m${line}\x1b[0m`),
  '',
].join('\n')

const slugOf = (label: string): string =>
  label.toLowerCase().replace(/\s+/g, '')

const REDIRECTS = new Map<string, string>(
  LINKS.map(([label, href]) => [`/${slugOf(label)}`, href]),
)

const LINKS_HTML = LINKS.map(
  ([label, href, d, vb = '0 0 24 24']) =>
    `<li><a href="/${slugOf(label)}" aria-label="${label}" title="${label}" data-label="${label}" data-href="${href.replace(/^https?:\/\/(www\.)?/, '')}"><svg class="icon" viewBox="${vb}" aria-hidden="true"><path d="${d}"/></svg></a></li>`,
).join('')

const SECURITY_HEADERS: Record<string, string> = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
}

function withSecurityHeaders(
  res: Response,
  extra?: Record<string, string | null>,
): Response {
  const headers = new Headers(res.headers)
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
    headers.set(k, v)
  }
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      if (v === null) {
        headers.delete(k)
      } else {
        headers.set(k, v)
      }
    }
  }
  return new Response(res.body, {status: res.status, headers})
}

function wantsCliText(request: Request): boolean {
  const accept = request.headers.get('accept') ?? ''
  if (accept.includes('text/html')) return false
  return (
    CLI_UA.test(request.headers.get('user-agent') ?? '') ||
    accept.includes('text/plain')
  )
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.hostname === 'www.dmit.ro') {
      url.hostname = 'dmit.ro'
      return withSecurityHeaders(Response.redirect(url.toString(), 301))
    }

    if (url.pathname === '/') {
      if (wantsCliText(request)) {
        return new Response(ANSI_CARD, {
          headers: {
            ...SECURITY_HEADERS,
            'Content-Type': 'text/plain; charset=utf-8',
            Vary: 'User-Agent, Accept',
          },
        })
      }
      const nonce = btoa(
        String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))),
      )
      const res = await env.ASSETS.fetch(
        new Request(url, {method: request.method}),
      )
      const rewritten = new HTMLRewriter()
        .on('#links', {
          element(el) {
            el.prepend(LINKS_HTML, {html: true})
          },
        })
        .on('script', {
          element(el) {
            el.setAttribute('nonce', nonce)
          },
        })
        .transform(res)
      return withSecurityHeaders(rewritten, {
        'Cache-Control': 'no-store',
        'Content-Security-Policy': `script-src 'nonce-${nonce}' 'strict-dynamic' https: http: 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; require-trusted-types-for 'script'`,
        ETag: null,
        Vary: 'User-Agent, Accept',
      })
    }

    const path = url.pathname.replace(/\/+$/, '').toLowerCase()
    const target = REDIRECTS.get(path)
    if (target) {
      console.log({event: 'click', slug: path.slice(1), target})
      return withSecurityHeaders(Response.redirect(target, 302), {
        'Cache-Control': 'no-store',
      })
    }

    return withSecurityHeaders(await env.ASSETS.fetch(request))
  },
}
