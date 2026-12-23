// Remembers that the visitor already picked between the portfolio and the resources. Storage can
// be blocked (private windows), and then the choice is simply asked again.
const KEY = "door-chosen"

export function doorChosen(): boolean {
	try {
		return window.localStorage.getItem(KEY) === "1"
	} catch {
		return false
	}
}

export function markDoorChosen() {
	try {
		window.localStorage.setItem(KEY, "1")
	} catch {}
}
