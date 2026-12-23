import Link from "next/link"

import { JoshueMark } from "@/components/atoms/JoshueMark"
import { Logo } from "@/components/atoms/Logo"

const card = "flex flex-1 flex-col items-start gap-4 p-6 text-left transition-transform duration-snap ease-snap hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 md:p-7"

// What a client comes looking for.
const offer = [
	["Case studies", "Real projects, what they do and how they are built."],
	["Services", "What I can take on for you, from design to deployment."],
	["Contact", "A direct line to me."],
] as const

/** The commercial side, in the portfolio's own style. */
export function PortfolioCard({ onChoose }: { onChoose: () => void }) {
	return (
		<button type="button" lang="en" onClick={onChoose} className={`${card} cursor-pointer border-2 border-ink bg-paper text-ink shadow-sticker-accent focus-visible:outline-accent`}>
			<Logo />
			<span className="font-display text-heading font-black uppercase font-stretch-[62%]">Portfolio</span>
			<span className="font-body text-body font-bold">Hiring? Start here.</span>
			<span className="font-body text-body text-ink-soft">
				For companies, founders and anyone who needs something built: product design and full-stack development.
			</span>
			<span className="flex flex-col self-stretch border-t-2 border-ink">
				{offer.map(([name, what]) => (
					<span key={name} className="flex flex-col gap-1 border-b-2 border-ink py-2">
						<span className="font-mono text-label uppercase text-ink">{name}</span>
						<span className="font-body text-small text-ink-soft">{what}</span>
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
		<Link href="/recursos" lang="es" onClick={onChoose} className={`${card} rounded-tile border border-md-line bg-md-panel text-md-text shadow-panel focus-visible:outline-md-accent`}>
			<span className="self-stretch rounded-tile bg-md-bg p-4 font-md-mono text-label leading-relaxed text-md-soft">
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
			<span className="font-md text-body text-md-soft">Soy tu agente de cabecera. Vengo con todo lo que un buen agente lleva encima, y sin pedir café:</span>
			<span className="flex flex-col self-stretch border-t border-md-line">
				{kit.map(([name, what]) => (
					<span key={name} className="flex flex-col gap-1 border-b border-md-line py-2">
						<span className="font-md-mono text-label text-md-accent">{name}/</span>
						<span className="font-md text-small text-md-soft">{what}</span>
					</span>
				))}
			</span>
			<span className="mt-auto rounded-tile bg-md-accent px-5 py-3 font-md text-sm font-semibold text-md-bg">Cárgame →</span>
		</Link>
	)
}
