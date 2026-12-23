"use client"

import Link from "next/link"

import { JoshueMark } from "@/components/atoms/JoshueMark"
import { Container } from "@/components/atoms/Container"
import { markDoorChosen } from "@/lib/door"

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-md-accent"

/** Header of /recursos, which has its own brand and no language switch. */
export function ResourcesHeader() {
	return (
		<header className="sticky top-0 z-50 border-b border-md-line bg-md-bg">
			<Container width="page" className="flex h-16 items-center justify-between gap-4">
				<Link href="/recursos" className={`text-xl text-md-text ${focus}`}>
					<JoshueMark />
				</Link>
				<Link href="/" onClick={markDoorChosen} className={`rounded-tile border border-md-line px-3 py-2 font-md-mono text-label text-md-soft uppercase hover:border-md-accent hover:text-md-text ${focus}`}>
					Portfolio
				</Link>
			</Container>
		</header>
	)
}
