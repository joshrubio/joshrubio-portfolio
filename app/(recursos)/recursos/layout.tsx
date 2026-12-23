import "@/styles/globals.css"

import type { Metadata } from "next"
import type { ReactNode } from "react"

import { ResourcesHeader } from "@/components/molecules/ResourcesHeader"
import { joshueFonts } from "@/lib/joshue-fonts"
import { buildResourcesMetadata } from "@/lib/metadata"

export const metadata: Metadata = buildResourcesMetadata()

// A root layout of its own: /recursos is in Spanish and has its own brand.
export default function ResourcesLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="es" data-brand="joshue" className={joshueFonts}>
			<body>
				<ResourcesHeader />
				<main>{children}</main>
			</body>
		</html>
	)
}
