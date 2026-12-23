"use client"

import { Button } from "@/components/atoms/Button"
import { Icon } from "@/components/atoms/Icon"
import { openDoor } from "@/lib/door"

const label = "Portfolio / Joshue.md"

/** Header button that brings the chooser back. */
export function DoorButton() {
	return (
		<Button size="sm" tone="paper" onClick={openDoor} aria-label={label} title={label} data-no-translate>
			<Icon name="split" size="sm" />
		</Button>
	)
}
