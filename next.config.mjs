import { redirects } from "./scripts/redirects.mjs"

const isDev = process.env.NODE_ENV === "development"

// The build is a static export served by Cloudflare as plain files: scripts/static-root.mjs
// puts English at the root. next dev skips that step, so the same rules are declared here.
/** @type {import('next').NextConfig} */
const nextConfig = {
	images: { unoptimized: true },
	...(isDev
		? {
				async redirects() {
					return [
						...redirects.map((entry) => ({ ...entry, permanent: true })),
						{ source: "/en", destination: "/", permanent: true },
						{ source: "/en/:path*", destination: "/:path*", permanent: true },
					]
				},
				async rewrites() {
					return {
						beforeFiles: [
							{ source: "/", destination: "/en" },
							{ source: "/:path((?!es$|es/|en$|en/|recursos$|recursos/|_next/|assets/|__next)[^.]*)", destination: "/en/:path" },
						],
					}
				},
			}
		: { output: "export" }),
}

export default nextConfig
