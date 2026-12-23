"use client"

import Link from "next/link"

import { Container } from "@/components/atoms/Container"
import { Heading } from "@/components/atoms/Heading"
import { Logo } from "@/components/atoms/Logo"
import { markDoorChosen } from "@/lib/door"

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"

/** Header of /recursos, which has its own name and no language switch. */
export function ResourcesHeader() {
	return (
		<header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
			<Container width="wide" className="flex h-16 items-center justify-between gap-4">
				<Link href="/recursos" className={`flex items-center gap-3 ${focus}`}>
					<Logo />
					{/* The brand is written in lower case, unlike the other headings. */}
					<Heading as="span" size="subhead" width="condensed" className="normal-case">
						joshue.md
					</Heading>
				</Link>
				<Link href="/" onClick={markDoorChosen} className={`border-2 border-ink px-3 py-2 font-display text-xs font-extrabold uppercase tracking-wide hover:bg-ink hover:text-paper ${focus}`}>
					Portfolio
				</Link>
			</Container>
		</header>
	)
}
