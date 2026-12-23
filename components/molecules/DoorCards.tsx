import Link from "next/link"

import { JoshueMark } from "@/components/atoms/JoshueMark"
import { Logo } from "@/components/atoms/Logo"

const card = "flex w-full max-w-sm flex-col items-start gap-3 p-4 text-left transition-transform duration-snap ease-snap hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 md:min-h-[30rem] md:gap-4 md:p-6"

// What a client comes looking for.
const offer = ["Case studies", "Services", "Contact"]

/** The commercial side, in the portfolio's own style. */
export function PortfolioCard({ onChoose }: { onChoose: () => void }) {
	return (
		<button type="button" lang="en" onClick={onChoose} className={`${card} cursor-pointer border-2 border-ink bg-paper text-ink shadow-sticker-accent focus-visible:outline-accent`}>
			<span className="flex items-center gap-3">
				<Logo />
				<span className="font-display text-heading font-black uppercase font-stretch-[62%]">Portfolio</span>
			</span>
			<span className="font-body text-body font-bold">Hiring? Start here.</span>
			<span className="font-body text-body text-ink-soft">
				For companies, founders and anyone who needs something built: product design and full-stack development.
			</span>
			<span className="flex flex-wrap gap-2 md:flex-col md:gap-0 md:self-stretch md:border-t-2 md:border-ink">
				{offer.map((name) => (
					<span key={name} className="border-2 border-ink px-2 py-1 font-mono text-label uppercase md:border-0 md:border-b-2 md:px-0 md:py-3">{name}</span>
				))}
			</span>
			<span className="mt-auto border-2 border-ink bg-accent px-5 py-3 font-display text-sm font-extrabold uppercase tracking-wide text-white">See the work →</span>
		</button>
	)
}

// What an agent carries, said for people.
const kit = ["skills", "tools", "recursos", "automatizaciones"]

/** The personal side, written as if it were the file that defines an agent. */
export function JoshueCard({ onChoose }: { onChoose: () => void }) {
	return (
		<Link href="/recursos" lang="es" onClick={onChoose} className={`${card} rounded-tile border border-md-line bg-md-panel text-md-text shadow-panel focus-visible:outline-md-accent`}>
			<span className="hidden self-stretch rounded-tile bg-md-bg p-3 font-md-mono text-label leading-relaxed text-md-soft md:block">
				---
				<br />
				name: joshue
				<br />
				description: úsame si vienes de redes
				<br />
				---
			</span>
			<span className="text-heading">
				<JoshueMark />
			</span>
			<span className="font-md text-body font-semibold">¿Me viste en un reel y quieres saber cómo se hace? Normal.</span>
			<span className="font-md text-body text-md-soft">Soy tu agente de cabecera. Vengo con todo encima y no pido café.</span>
			<span className="flex flex-wrap gap-2">
				{kit.map((name) => (
					<span key={name} className="rounded-tile border border-md-line px-2 py-1 font-md-mono text-label text-md-accent">{name}/</span>
				))}
			</span>
			<span className="mt-auto rounded-tile bg-md-accent px-5 py-3 font-md text-sm font-semibold text-md-bg">Cárgame →</span>
		</Link>
	)
}
