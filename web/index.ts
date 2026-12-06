interface Env {
  ASSETS: Fetcher
}

export default {
  fetch(request: Request, env: Env): Promise<Response> | Response {
    const url = new URL(request.url)
    if (url.hostname === 'www.dmit.ro') {
      url.hostname = 'dmit.ro'
      return Response.redirect(url.toString(), 301)
    }
    return env.ASSETS.fetch(request)
  },
}
