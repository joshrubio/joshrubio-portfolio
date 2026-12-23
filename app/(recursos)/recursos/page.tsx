import { ResourcesIntro } from "@/components/molecules/ResourcesIntro"

export default function Resources() {
	return (
		<ResourcesIntro
			label="Joshue.md"
			title="Recursos"
			summary="Lo que ves en mis redes, con las instrucciones incluidas. Estoy llenando las carpetas: todavía no hay nada publicado."
			folders={["skills", "tools", "recursos", "automatizaciones"]}
			status="pronto"
		/>
	)
}
