"use client"

import { useLayoutEffect, useRef, type ReactNode } from "react"

import { JoshueCard, PortfolioCard } from "@/components/molecules/DoorCards"
import { doorChosen, hideDoor, markDoorChosen, takeDoorReturn } from "@/lib/door"
import { joshueFonts } from "@/lib/joshue-fonts"

// Covers the whole screen behind the hovered card: blurs it and lights it with that side's colour.
const backdrop = "pointer-events-none fixed inset-0 hidden opacity-0 backdrop-blur-md transition-opacity duration-700 md:block md:group-hover:opacity-100"

/** The resting spot of a card: the only place that starts its hover. */
function Door({ glow, children }: { glow: "glow-accent" | "glow-md"; children: ReactNode }) {
	return (
		// The delayed z-index keeps a card on top until it is back in place.
		<div className="group relative z-0 flex w-full max-w-sm justify-center transition-[z-index] delay-700 duration-0 md:h-[30rem] md:max-w-lg md:hover:z-20 md:hover:delay-0">
			<div aria-hidden className={`${backdrop} ${glow}`} />
			{children}
		</div>
	)
}

/** First visit to the home page: the portfolio stays underneath, the other door leaves for /recursos. */
export function DoorChooser() {
	const ref = useRef<HTMLDialogElement>(null)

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
					<Door glow="glow-accent">
						<PortfolioCard onChoose={stay} />
					</Door>
				</div>
				<div className={`${joshueFonts} md-grid flex flex-1 items-center justify-center p-3 md:p-8`}>
					<Door glow="glow-md">
						<JoshueCard onChoose={markDoorChosen} />
					</Door>
				</div>
			</div>
		</dialog>
	)
}
