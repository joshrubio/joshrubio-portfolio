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

// Runs in <head>, before the first paint: without it the home page shows for an instant
// before React can open the chooser over it. styles/globals.css reads the attribute.
export const doorScript = `if(location.pathname==="/"&&!location.hash){var c;try{c=localStorage.getItem("${KEY}")}catch(e){}if(c!=="1")document.documentElement.dataset.door="open"}`

export function hideDoor() {
	delete document.documentElement.dataset.door
}

const RETURN_KEY = "door-return"

/** Back to the chooser, which only lives on the English home page. */
export function openDoor() {
	try {
		window.sessionStorage.setItem(RETURN_KEY, window.location.pathname)
		window.localStorage.removeItem(KEY)
	} catch {}
	window.location.assign("/")
}

/** The page to go back to when the visitor came from another one and picks the portfolio. */
export function takeDoorReturn(): string | null {
	try {
		const path = window.sessionStorage.getItem(RETURN_KEY)
		window.sessionStorage.removeItem(RETURN_KEY)
		if (!path || path === "/" || path.startsWith("/recursos")) return null
		return path
	} catch {
		return null
	}
}

export function markDoorChosen() {
	try {
		window.localStorage.setItem(KEY, "1")
	} catch {}
}
