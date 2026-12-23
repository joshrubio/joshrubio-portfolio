// On Windows, Next writes the prefetch files of a static export as nested folders
// (__next.a/b/c.txt) while the browser asks for __next.a.b.c.txt. This renames them.
// On Linux and macOS there is nothing to move.
import { readdirSync, renameSync, rmSync } from "node:fs"
import path from "node:path"

function flatten(folder, target, prefix) {
	for (const entry of readdirSync(folder, { withFileTypes: true })) {
		const source = path.join(folder, entry.name)
		const name = `${prefix}.${entry.name}`
		if (entry.isDirectory()) flatten(source, target, name)
		else renameSync(source, path.join(target, name))
	}
}

function walk(folder) {
	for (const entry of readdirSync(folder, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue
		const child = path.join(folder, entry.name)
		if (entry.name.startsWith("__next.")) {
			flatten(child, folder, entry.name)
			rmSync(child, { recursive: true })
		} else walk(child)
	}
}

walk("out")
