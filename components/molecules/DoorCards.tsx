import Link from "next/link"
import type { ReactNode } from "react"

import { JoshueMark } from "@/components/atoms/JoshueMark"
import { Logo } from "@/components/atoms/Logo"

// Hovering the card opens it: it grows, brings it to the middle of the screen, opens its descriptions and makes
// it beat. DoorChooser decides which one is open, from the wrapper, which stays put: a CSS hover on the
// card would let it slide from under the pointer and flicker.
// Only position, scale and the descriptions' height move. The width never changes, so no line of text
// rewraps halfway through the animation.
const motion = "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
const card = `relative flex w-full max-w-sm flex-col items-start gap-3 p-4 text-left transition-[translate,scale] ${motion} focus-visible:outline-2 focus-visible:outline-offset-4 md:absolute md:top-1/2 md:left-1/2 md:min-h-[30rem] md:max-w-none md:-translate-x-1/2 md:-translate-y-1/2 md:gap-2.5 md:p-5 md:group-data-[open]:scale-[1.03] md:group-data-[open]:motion-safe:heartbeat`

/** Collapsed until the card is open; phones keep the short card. */
function Reveal({ children }: { children: ReactNode }) {
	return (
		<span className={`hidden grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] ${motion} md:grid md:group-data-[open]:grid-rows-[1fr] md:group-data-[open]:opacity-100`}>
			<span className="overflow-hidden">{children}</span>
		</span>
	)
}

// What a client comes looking for.
const offer = [
	["Case studies", "Real projects, what they do and how they are built."],
	["Services", "What I can take on for you, from design to deployment."],
	["Contact", "A direct line to me."],
] as const

/** The commercial side, in the portfolio's own style. */
export function PortfolioCard({ onChoose }: { onChoose: () => void }) {
	return (
		<button type="button" lang="en" onClick={onChoose} className={`${card} cursor-pointer md:group-data-[open]:translate-x-[calc(25vw-50%)] border-2 border-ink bg-paper text-ink shadow-sticker-accent focus-visible:outline-accent`}>
			<span className="flex items-center gap-3">
				<Logo />
				<span className="font-display text-heading font-black uppercase font-stretch-[62%]">Portfolio</span>
			</span>
			<span className="font-body text-body font-bold">Hiring? Start here.</span>
			<span className="font-body text-body text-ink-soft">
				For companies, founders and anyone who needs something built: product design and full-stack development.
			</span>
			<span className="flex flex-wrap gap-2 md:flex-col md:gap-0 md:self-stretch md:border-t-2 md:border-ink">
				{offer.map(([name, what]) => (
					<span key={name} className="flex flex-col border-2 border-ink px-2 py-1 md:border-0 md:border-b-2 md:px-0 md:py-3">
						<span className="font-mono text-label uppercase">{name}</span>
						<Reveal>
							<span className="block pt-1 font-body text-small text-ink-soft">{what}</span>
						</Reveal>
					</span>
				))}
			</span>
			<span className="mt-auto border-2 border-ink bg-accent px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-white">See the work →</span>
		</button>
	)
}

// What an agent carries, said for people.
const kit = [
	["skills", "Lo que ya sé hacer, explicado para que lo hagas tú."],
	["tools", "Las herramientas que uso de verdad."],
	["recursos", "Guías y descargas para eso que llevas semanas diciendo que vas a montar."],
	["automatizaciones", "Lo que trabaja mientras tú duermes."],
] as const

/** The personal side, written as if it were the file that defines an agent. */
export function JoshueCard({ onChoose }: { onChoose: () => void }) {
	return (
		<Link href="/recursos" lang="es" onClick={onChoose} className={`${card} rounded-tile border border-md-line bg-md-panel md:group-data-[open]:translate-x-[calc(-25vw-50%)] text-md-text shadow-panel focus-visible:outline-md-accent`}>
			<span className="hidden self-stretch rounded-tile bg-md-bg p-3 font-md-mono text-label leading-snug text-md-soft md:block">
				---
				<br />
				name: joshue
				<br />
				description: úsame si vienes de redes y quieres mis trucos
				<br />
				---
			</span>
			<span className="text-heading">
				<JoshueMark />
			</span>
			<span className="font-md text-body font-semibold">¿Me viste en un reel y quieres saber cómo se hace? Normal.</span>
			<span className="font-md text-body text-md-soft">
				Soy tu agente de cabecera. <span className="md:hidden">Vengo con todo encima y no pido café.</span><span className="max-md:hidden">Vengo con todo lo que un buen agente lleva encima, y sin pedir café:</span>
			</span>
			<span className="flex flex-wrap gap-2 md:flex-col md:gap-0 md:self-stretch md:border-t md:border-md-line">
				{kit.map(([name, what]) => (
					<span key={name} className="flex flex-col rounded-tile border border-md-line px-2 py-1 md:rounded-none md:border-0 md:border-b md:px-0">
						<span className="font-md-mono text-label text-md-accent">{name}/</span>
						<Reveal>
							<span className="block pt-1 font-md text-small text-md-soft">{what}</span>
						</Reveal>
					</span>
				))}
			</span>
			<span className="mt-auto rounded-tile bg-md-accent px-5 py-3 font-md text-sm font-semibold text-md-bg">Cárgame →</span>
		</Link>
	)
}
