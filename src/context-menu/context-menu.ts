import { LitElement, html, isServer } from "lit"
import { customElement, property, query } from "lit/decorators.js"
import { Settings } from "../types.js"
import {
	setThemeColorVariables,
	subscribeSettingsChange,
	unsubscribeSettingsChange
} from "../utils.js"
import { globalStyles } from "../styles.js"
import { contextMenuStyles } from "./context-menu.styles.js"
import { slideIn, slideOut } from "./context-menu.animations.js"

export const contextMenuTagName = "dav-context-menu"

@customElement(contextMenuTagName)
export class ContextMenu extends LitElement {
	static styles = [globalStyles, contextMenuStyles]

	@query(".container") container: HTMLDivElement

	private resizeObserver?: ResizeObserver
	private animation?: Animation

	@property({ type: Boolean }) visible: boolean = false
	@property({ type: Number }) posX: number = 0
	@property({ type: Number }) posY: number = 0

	connectedCallback() {
		super.connectedCallback()
		subscribeSettingsChange(this.settingsChange)
		if (this.hasUpdated) {
			this.container.hidden = !this.visible
			if (this.visible) this.requestUpdate()
		}
	}

	disconnectedCallback() {
		super.disconnectedCallback()
		unsubscribeSettingsChange(this.settingsChange)
		this.stopPositioning()
		this.animation?.cancel()
	}

	settingsChange = (settings: Settings) => {
		setThemeColorVariables(this.style, settings.theme)
	}

	updated(changedProperties: Map<string, unknown>) {
		if (isServer || !this.isConnected) return

		if (this.visible) {
			this.container.hidden = false
			if (!this.resizeObserver) {
				this.resizeObserver = new ResizeObserver(this.updatePosition)
				this.resizeObserver.observe(this.container)
				window.addEventListener("resize", this.updatePosition)
				window.addEventListener("scroll", this.updatePosition, true)
			}
			this.updatePosition()
		} else {
			this.stopPositioning()
		}

		if (changedProperties.get("visible") == null) return
		this.animation?.cancel()
		if (this.visible) {
			this.animation = slideIn(this.container)
		} else {
			this.animation = slideOut(this.container)
			this.animation.onfinish = () => {
				if (!this.visible) this.container.hidden = true
			}
		}
	}

	private stopPositioning() {
		if (!this.resizeObserver) return
		this.resizeObserver.disconnect()
		this.resizeObserver = undefined
		window.removeEventListener("resize", this.updatePosition)
		window.removeEventListener("scroll", this.updatePosition, true)
	}

	private updatePosition = () => {
		const margin = 8
		const viewport = document.documentElement
		const menu = this.container
		menu.style.maxWidth = `${viewport.clientWidth - 2 * margin}px`
		menu.style.maxHeight = `${viewport.clientHeight - 2 * margin}px`

		// Measure the layout independently of the slide animation.
		const width = menu.offsetWidth
		const height = menu.offsetHeight
		const x = this.posX - window.scrollX
		const below = this.posY - window.scrollY
		const above = below - height
		const maxX = viewport.clientWidth - margin - width
		const maxY = viewport.clientHeight - margin - height
		const y = below > maxY && above >= margin ? above : below

		menu.style.left = `${Math.max(margin, Math.min(x, maxX))}px`
		menu.style.top = `${Math.max(margin, Math.min(y, maxY))}px`
	}

	render() {
		return html`
			<div class="container" hidden>
				<slot></slot>
			</div>
		`
	}
}
