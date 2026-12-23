import { redirects } from "./redirects.mjs"

// English is served without a prefix and Spanish under /es. The build writes both as static
// files under /en and /es, so unprefixed paths are read from /en without changing the address.
const APEX_HOST = "joshrubio.es"
const redirectMap = new Map(redirects.map(({ source, destination }) => [source, destination]))

function redirect(url, pathname) {
	const target = new URL(url)
	target.pathname = pathname
	return Response.redirect(target.toString(), 308)
}

// The asset server answers with a 307 when a name needs other URL encoding ($ in prefetch
// files). It is followed here so the /en prefix never reaches the browser.
async function asset(env, request, url = new URL(request.url)) {
	const response = await env.ASSETS.fetch(new Request(url, request))
	if (response.status !== 307) return response
	return env.ASSETS.fetch(new Request(new URL(response.headers.get("Location"), url), request))
}

const worker = {
	async fetch(request, env) {
		const url = new URL(request.url)
		const { pathname } = url

		if (url.hostname === APEX_HOST) {
			url.hostname = `www.${APEX_HOST}`
			return Response.redirect(url.toString(), 308)
		}

		const destination = redirectMap.get(pathname)
		if (destination) return redirect(url, destination)

		if (pathname === "/en" || pathname.startsWith("/en/")) return redirect(url, pathname.slice(3) || "/")

		if (pathname === "/es" || pathname.startsWith("/es/")) return asset(env, request)

		// Files at the root of public/ (favicon.ico, icon.svg...) exist without a language.
		if (pathname.includes(".")) {
			const file = await asset(env, request)
			if (file.status !== 404) return file
		}

		const english = new URL(url)
		// The home page is exported as en.html / en.txt, not en/index.*.
		if (pathname === "/") english.pathname = "/en"
		else if (pathname === "/index.txt") english.pathname = "/en.txt"
		else english.pathname = `/en${pathname}`
		return asset(env, request, english)
	},
}

export default worker
