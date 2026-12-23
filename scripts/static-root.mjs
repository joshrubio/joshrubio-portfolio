// English is the default language and has no prefix, but Next exports it under /en. The site is
// served as plain files (no Worker), so the English build is moved to the root of out/.
import { existsSync, readdirSync, renameSync, rmdirSync, writeFileSync } from "node:fs"
import path from "node:path"

import { redirects } from "./redirects.mjs"

function move(source, target) {
	if (existsSync(target)) throw new Error(`static-root: ${target} already exists`)
	renameSync(source, target)
}

// The home page is exported as en.html / en.txt, not en/index.*.
move("out/en.html", "out/index.html")
move("out/en.txt", "out/index.txt")
for (const name of readdirSync("out/en")) move(path.join("out/en", name), path.join("out", name))
rmdirSync("out/en")

const rules = [...redirects.map(({ source, destination }) => `${source} ${destination} 308`), "/en / 308", "/en/* /:splat 308"]
writeFileSync("out/_redirects", `${rules.join("\n")}\n`)
