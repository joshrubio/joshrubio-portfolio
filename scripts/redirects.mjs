// Old addresses, used by next dev (next.config.mjs) and written to out/_redirects by the build.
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
