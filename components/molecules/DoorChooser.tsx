"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"

import { Heading } from "@/components/atoms/Heading"
import { Text } from "@/components/atoms/Text"
import { doorChosen, markDoorChosen } from "@/lib/door"

const doorStyles =
	"flex flex-1 flex-col items-center justify-center gap-3 border-2 border-ink p-8 text-center shadow-sticker transition-transform duration-snap ease-snap hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:p-14"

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
			aria-label="Portfolio or Recursos"
			data-no-translate
			onCancel={markDoorChosen}
			className="m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-paper p-0 text-ink open:flex"
		>
			<div className="m-auto flex w-full max-w-4xl flex-col gap-6 p-6 md:flex-row">
				<button type="button" lang="en" onClick={stay} className={`${doorStyles} bg-paper`}>
					<Heading as="span" size="title" width="condensed">
						Portfolio
					</Heading>
					<Text as="span" align="center">Product design and full-stack work</Text>
				</button>
				<Link href="/recursos" lang="es" onClick={markDoorChosen} className={`${doorStyles} bg-accent`}>
					<Heading as="span" size="title" width="condensed" tone="paper">
						Recursos
					</Heading>
					<Text as="span" tone="white" align="center">
						Guías, descargas y herramientas en español
					</Text>
				</Link>
			</div>
		</dialog>
	)
}
