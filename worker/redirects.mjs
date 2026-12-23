// Old addresses, shared by the Worker (production) and next.config.mjs (next dev).
const retiredTemplatePages = ["/index-2", "/index-3", "/work-single", "/legacy-home"]
const redirectedToBlog = ["/blog", "/blog-details"]

export const redirects = [
	...retiredTemplatePages.flatMap((source) => [
		{ source, destination: "/" },
		{ source: `/es${source}`, destination: "/es" },
	]),
	...redirectedToBlog.flatMap((source) => [
		{ source, destination: "/blog-list" },
		{ source: `/es${source}`, destination: "/es/blog-list" },
	]),
]
