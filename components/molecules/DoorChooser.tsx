"use client"

import { useLayoutEffect, useRef, type ReactNode } from "react"

import { JoshueCard, PortfolioCard } from "@/components/molecules/DoorCards"
import { useOneDoorAtATime, type Side } from "@/components/molecules/useOneDoorAtATime"
import { doorChosen, hideDoor, markDoorChosen, takeDoorReturn } from "@/lib/door"
import { joshueFonts } from "@/lib/joshue-fonts"

// Covers the whole screen behind the hovered card: blurs it and lights it with that side's colour.
const backdrop = "pointer-events-none fixed inset-0 hidden opacity-0 backdrop-blur-md transition-opacity duration-700 md:block md:group-data-[open]:opacity-100"

interface DoorProps {
	side: Side
	glow: "glow-accent" | "glow-md"
	doors: ReturnType<typeof useOneDoorAtATime>
	children: ReactNode
}

/** The resting spot of a card: the only place that opens it, and only with a mouse. */
function Door({ side, glow, doors, children }: DoorProps) {
	return (
		// The delayed z-index keeps a card on top until it is back in place.
		<div
			data-open={doors.open === side || undefined}
			onPointerEnter={(event) => event.pointerType === "mouse" && doors.enter(side)}
			onPointerLeave={(event) => event.pointerType === "mouse" && doors.leave(side)}
			className="group relative z-0 flex w-full max-w-sm justify-center transition-[z-index] delay-700 duration-0 md:h-[30rem] md:max-w-lg md:data-[open]:z-20 md:data-[open]:delay-0"
		>
			<div aria-hidden className={`${backdrop} ${glow}`} />
			{children}
		</div>
	)
}

/** First visit to the home page: the portfolio stays underneath, the other door leaves for /recursos. */
export function DoorChooser() {
	const ref = useRef<HTMLDialogElement>(null)
	const doors = useOneDoorAtATime()

	useLayoutEffect(() => {
		const dialog = ref.current
		// A link to a section (/#contact) already says where the visitor is going.
		if (!dialog || doorChosen() || window.location.hash) return hideDoor()
		dialog.showModal()
		return () => {
			dialog.close()
			hideDoor()
		}
	}, [])

	const stay = () => {
		markDoorChosen()
		const back = takeDoorReturn()
		if (back) return window.location.assign(back)
		hideDoor()
		ref.current?.close()
	}

	return (
		<dialog
			ref={ref}
			aria-label="Portfolio or Joshue.md"
			data-no-translate
			onCancel={stay}
			className="door m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-paper p-0 text-ink"
		>
			{/* One half per side of the brand: stacked on phones, side by side from md up. */}
			<div className="flex min-h-full flex-col md:flex-row">
				<div className="paper-grid flex flex-1 items-center justify-center p-3 md:p-8">
					<Door side="portfolio" glow="glow-accent" doors={doors}>
						<PortfolioCard onChoose={stay} />
					</Door>
				</div>
				<div className={`${joshueFonts} md-grid flex flex-1 items-center justify-center p-3 md:p-8`}>
					<Door side="joshue" glow="glow-md" doors={doors}>
						<JoshueCard onChoose={markDoorChosen} />
					</Door>
				</div>
			</div>
		</dialog>
	)
}
