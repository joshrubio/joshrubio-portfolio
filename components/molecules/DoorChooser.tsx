"use client"

import { useLayoutEffect, useRef } from "react"

import { JoshueCard, PortfolioCard } from "@/components/molecules/DoorCards"
import { doorChosen, hideDoor, markDoorChosen, takeDoorReturn } from "@/lib/door"
import { joshueFonts } from "@/lib/joshue-fonts"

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
					<PortfolioCard onChoose={stay} />
				</div>
				<div className={`${joshueFonts} md-grid flex flex-1 items-center justify-center p-3 md:p-8`}>
					<JoshueCard onChoose={markDoorChosen} />
				</div>
			</div>
		</dialog>
	)
}
