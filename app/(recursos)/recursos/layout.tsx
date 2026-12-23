import "@/styles/globals.css"

import type { Metadata } from "next"
import { Archivo, Caveat, DM_Mono } from "next/font/google"
import type { ReactNode } from "react"

import { ResourcesHeader } from "@/components/molecules/ResourcesHeader"
import { buildResourcesMetadata } from "@/lib/metadata"

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" })
const dmMono = DM_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-dm-mono", display: "swap" })
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" })

export const metadata: Metadata = buildResourcesMetadata()

// A root layout of its own: /recursos is in Spanish and does not share the portfolio's chrome.
export default function ResourcesLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="es" className={`${archivo.variable} ${dmMono.variable} ${caveat.variable}`}>
			<body>
				<ResourcesHeader />
				<main>{children}</main>
			</body>
		</html>
	)
}
