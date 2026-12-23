import { Container } from "@/components/atoms/Container"

export interface ResourcesIntroProps {
	label: string
	title: string
	summary: string
	folders: readonly string[]
	status: string
}

/** Opening of /recursos: what joshue.md holds, listed like the folders of an agent. */
export function ResourcesIntro({ label, title, summary, folders, status }: ResourcesIntroProps) {
	return (
		<Container width="page" className="grid gap-12 py-16 md:grid-cols-2 md:items-start md:py-28">
			<div className="flex flex-col gap-5">
				<p className="font-md-mono text-label text-md-accent uppercase">{label}</p>
				<h1 className="font-md text-title font-semibold tracking-tight text-md-text">
					{title}
					<span className="text-md-accent">.</span>
				</h1>
				<p className="max-w-md font-md text-body text-md-soft">{summary}</p>
			</div>
			<ul className="rounded-tile border border-md-line bg-md-panel">
				{folders.map((folder) => (
					<li key={folder} className="flex items-center justify-between gap-4 border-b border-md-line px-5 py-4 font-md-mono text-small last:border-b-0">
						<span className="text-md-text">{folder}/</span>
						<span className="text-md-soft">{status}</span>
					</li>
				))}
			</ul>
		</Container>
	)
}
