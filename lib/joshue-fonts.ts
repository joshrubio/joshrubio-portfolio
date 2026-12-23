import { Geist, IBM_Plex_Mono } from "next/font/google"

// Typefaces of the joshue.md brand, used by /recursos and by its card on the home page.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })
const plexMono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-plex-mono", display: "swap" })

export const joshueFonts = `${geist.variable} ${plexMono.variable}`
