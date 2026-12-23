"use client"

import { useEffect, useRef } from "react"

import { JoshueCard, PortfolioCard } from "@/components/molecules/DoorCards"
import { doorChosen, markDoorChosen } from "@/lib/door"
import { joshueFonts } from "@/lib/joshue-fonts"

/** First visit to the home page: the portfolio stays underneath, the other door leaves for /recursos. */
export function DoorChooser() {
	const ref = useRef<HTMLDialogElement>(null)

	useEffect(() => {
		const dialog = ref.current
		// A link to a section (/#contact) already says where the visitor is going.
		if (!dialog || doorChosen() || window.location.hash) return
		dialog.showModal()
		return () => dialog.close()
	}, [])

	const stay = () => {
		markDoorChosen()
		ref.current?.close()
	}

	return (
		<dialog
			ref={ref}
			aria-label="Portfolio or Joshue.md"
			data-no-translate
			onCancel={markDoorChosen}
			className="m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-paper p-0 text-ink"
		>
			{/* One half per side of the brand: stacked on phones, side by side from md up. */}
			<div className="flex min-h-full flex-col md:flex-row">
				<div className="paper-grid flex flex-1 items-center justify-center p-6 md:p-10">
					<div className="flex w-full max-w-md md:h-full md:max-h-[46rem]">
						<PortfolioCard onChoose={stay} />
					</div>
				</div>
				<div className={`${joshueFonts} flex flex-1 items-center justify-center bg-md-bg p-6 md:p-10`}>
					<div className="flex w-full max-w-md md:h-full md:max-h-[46rem]">
						<JoshueCard onChoose={markDoorChosen} />
					</div>
				</div>
			</div>
		</dialog>
	)
}
