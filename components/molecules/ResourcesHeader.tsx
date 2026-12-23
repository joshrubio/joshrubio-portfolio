"use client"

import Link from "next/link"

import { Container } from "@/components/atoms/Container"
import { Icon } from "@/components/atoms/Icon"
import { JoshueMark } from "@/components/atoms/JoshueMark"
import { markDoorChosen, openDoor } from "@/lib/door"

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-md-accent"

const control = `flex h-9 items-center rounded-tile border border-md-line px-3 font-md-mono text-label text-md-soft uppercase hover:border-md-accent hover:text-md-text ${focus}`

/** Header of /recursos, which has its own brand and no language switch. */
export function ResourcesHeader() {
	return (
		<header className="sticky top-0 z-50 border-b border-md-line bg-md-bg">
			<Container width="page" className="flex h-16 items-center justify-between gap-4">
				<Link href="/recursos" className={`text-xl text-md-text ${focus}`}>
					<JoshueMark />
				</Link>
				<div className="flex items-center gap-2">
					<button type="button" onClick={openDoor} aria-label="Volver a la entrada" title="Volver a la entrada" className={`${control} cursor-pointer`}>
						<Icon name="split" size="sm" />
					</button>
					<Link href="/" onClick={markDoorChosen} className={control}>
						Portfolio
					</Link>
				</div>
			</Container>
		</header>
	)
}
