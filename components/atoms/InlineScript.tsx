// A script that runs while the browser parses the page. The type swap keeps React from
// warning about a <script> it cannot run on the client (see Next's "preventing flash" guide).
export function InlineScript({ html }: { html: string }) {
	return (
		<script
			type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
			suppressHydrationWarning
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	)
}
