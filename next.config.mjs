import { redirects } from "./worker/redirects.mjs"

const isDev = process.env.NODE_ENV === "development"

// The build is a static export served by Cloudflare, where worker/index.js handles languages
// and old addresses. next dev has no Worker, so the same rules are declared here for it.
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
							{ source: "/:path((?!es$|es/|en$|en/|_next/|assets/|__next)[^.]*)", destination: "/en/:path" },
						],
					}
				},
			}
		: { output: "export" }),
}

export default nextConfig
