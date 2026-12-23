import { useEffect, useRef, useState } from "react"

export type Side = "portfolio" | "joshue"

// As long as the card's transition in DoorCards.
const RETURN_MS = 700

/**
 * Which card is open. An open card covers part of the other one's resting spot, so the pointer
 * reaches that spot while the card is still on its way back: the other one waits until it is home.
 */
export function useOneDoorAtATime() {
	const [open, setOpen] = useState<Side | null>(null)
	const door = useRef<{ open: Side | null; hovered: Side | null; returning: Side | null; timer: number }>({ open: null, hovered: null, returning: null, timer: 0 })

	useEffect(() => {
		const state = door.current
		return () => window.clearTimeout(state.timer)
	}, [])

	const show = (side: Side | null) => {
		door.current.open = side
		setOpen(side)
	}

	const enter = (side: Side) => {
		const state = door.current
		state.hovered = side
		if (state.open || (state.returning && state.returning !== side)) return
		window.clearTimeout(state.timer)
		state.returning = null
		show(side)
	}

	const leave = (side: Side) => {
		const state = door.current
		if (state.hovered === side) state.hovered = null
		if (state.open !== side) return
		show(null)
		state.returning = side
		state.timer = window.setTimeout(() => {
			state.returning = null
			if (state.hovered) show(state.hovered)
		}, RETURN_MS)
	}

	return { open, enter, leave }
}
