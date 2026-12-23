"use client"

import { useLayoutEffect, useRef } from "react"

import { JoshueCard, PortfolioCard } from "@/components/molecules/DoorCards"
import { doorChosen, hideDoor, markDoorChosen, takeDoorReturn } from "@/lib/door"
import { joshueFonts } from "@/lib/joshue-fonts"

// Covers the whole screen behind the hovered card: blurs it and lights it with that side's colour.
const backdrop = "pointer-events-none fixed inset-0 hidden opacity-0 backdrop-blur-md transition-opacity duration-500 md:block md:group-hover:opacity-100"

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
				<div className="group paper-grid relative flex flex-1 items-center justify-center p-3 md:p-8 md:hover:z-20">
						<div aria-hidden className={`${backdrop} glow-accent`} />
					<PortfolioCard onChoose={stay} />
				</div>
				<div className={`${joshueFonts} group md-grid relative flex flex-1 items-center justify-center p-3 md:p-8 md:hover:z-20`}>
						<div aria-hidden className={`${backdrop} glow-md`} />
					<JoshueCard onChoose={markDoorChosen} />
				</div>
			</div>
		</dialog>
	)
}
