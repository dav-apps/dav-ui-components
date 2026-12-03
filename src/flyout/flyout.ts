import { LitElement, html, isServer } from "lit"
import { customElement, property, query, state } from "lit/decorators.js"
import { classMap } from "lit/directives/class-map.js"
import { Alignment, Settings } from "../types.js"
import {
	setThemeColorVariables,
	subscribeSettingsChange,
	unsubscribeSettingsChange,
	convertStringToAlignment
} from "../utils.js"
import { globalStyles } from "../styles.js"
import { flyoutStyles } from "./flyout.styles.js"
import { flyoutIn, flyoutOut } from "./flyout.animations.js"

export const flyoutTagName = "dav-flyout"
// In the top layer the panel is not clipped by a card, dialog or other overflow
const supportsPopover =
	!isServer && typeof HTMLElement.prototype.showPopover === "function"
// Distance between the anchor and the panel, the arrow sits in this gap
const anchorGap = 12
// Half of the rotated square that forms the arrow
const arrowSize = 6
// Keeps the panel and the arrow away from the edges of the viewport and panel
const edgeMargin = 8

/**
 * A panel that opens below the element it belongs to, e.g. the profile button
 * in a header, with an arrow pointing to that element. Fill it with
 * dav-flyout-item elements.
 */
@customElement(flyoutTagName)
export class Flyout extends LitElement {
	static styles = [globalStyles, flyoutStyles]

	@query(".flyout") private panel: HTMLDivElement
	@query(".arrow") private arrow: HTMLDivElement

	@state() private open: boolean = false

	@property({ type: Boolean }) visible: boolean = false
	@property() anchor: string = ""
	@property({
		type: String,
		converter: (value: string) => convertStringToAlignment(value)
	})
	align: Alignment = Alignment.end
	@property() headline: string = ""
	@property() subhead: string = ""
	@property() imageSrc: string = ""
	@property({ type: Number }) width: number = 260

	private animation: Animation = null
	// Whether the panel opens above the anchor, because it does not fit below
	private above: boolean = false

	connectedCallback() {
		super.connectedCallback()
		subscribeSettingsChange(this.settingsChange)
		this.open = this.visible
		if (!isServer) {
			document.addEventListener("click", this.documentClick, true)
			document.addEventListener("keydown", this.documentKeyDown)
		}
	}

	disconnectedCallback() {
		super.disconnectedCallback()
		unsubscribeSettingsChange(this.settingsChange)
		if (!isServer) {
			document.removeEventListener("click", this.documentClick, true)
			document.removeEventListener("keydown", this.documentKeyDown)
		}
		this.followAnchor(false)
	}

	settingsChange = (settings: Settings) => {
		setThemeColorVariables(this.style, settings.theme)
	}

	// Set here and not in the template, a server rendered panel hydrates without it
	firstUpdated() {
		if (supportsPopover) this.panel.setAttribute("popover", "manual")
		if (this.open) this.show(false)
	}

	updated(changedProperties: Map<string, any>) {
		if (
			!changedProperties.has("visible") ||
			changedProperties.get("visible") == null
		)
			return

		if (this.visible) this.show(true)
		else this.hide()
	}

	private show(animate: boolean) {
		this.animation?.cancel()
		this.open = true

		// Wait for the render with the open panel, so it has a size to position
		this.updateComplete.then(() => {
			if (!this.visible) return

			if (supportsPopover && !this.panel.matches(":popover-open"))
				this.panel.showPopover()

			this.position()
			this.followAnchor(true)
			if (animate && !this.prefersReducedMotion())
				this.animation = flyoutIn(this.panel, this.above)
		})
	}

	private hide() {
		this.followAnchor(false)
		this.animation?.cancel()

		const close = () => {
			if (supportsPopover && this.panel.matches(":popover-open"))
				this.panel.hidePopover()
			this.open = false

			// Remove the end state of the out animation (fill: forwards) only
			// once the panel is hidden, else it stays invisible on the next open
			this.animation?.cancel()
			this.animation = null
		}

		if (!this.open || this.prefersReducedMotion()) {
			close()
			return
		}

		this.animation = flyoutOut(this.panel, this.above)
		this.animation.onfinish = close
	}

	private prefersReducedMotion() {
		return matchMedia("(prefers-reduced-motion: reduce)").matches
	}

	private followAnchor(follow: boolean) {
		if (isServer) return

		if (follow) {
			window.addEventListener("scroll", this.position, true)
			window.addEventListener("resize", this.position)
		} else {
			window.removeEventListener("scroll", this.position, true)
			window.removeEventListener("resize", this.position)
		}
	}

	/** The element with the id given in anchor, otherwise the previous sibling */
	private getAnchorElement(): Element {
		if (this.anchor.length > 0) {
			const root = this.getRootNode() as Document | ShadowRoot
			return root.getElementById?.(this.anchor) ?? null
		}

		return this.previousElementSibling
	}

	// The panel sits fixed below the anchor, or above it when there is not enough
	// space below and more above. The arrow points to the center of the anchor.
	private position = () => {
		const anchor = this.getAnchorElement()
		if (anchor == null || this.panel == null) return

		const rect = anchor.getBoundingClientRect()
		const width = Math.min(this.width, window.innerWidth - 2 * edgeMargin)
		const anchorCenter = rect.left + rect.width / 2
		let left: number

		switch (this.align) {
			case Alignment.start:
				left = rect.left
				break
			case Alignment.center:
				left = anchorCenter - width / 2
				break
			default:
				left = rect.right - width
		}

		left = Math.max(
			edgeMargin,
			Math.min(left, window.innerWidth - width - edgeMargin)
		)

		this.panel.style.left = `${left}px`
		this.panel.style.width = `${width}px`

		// Measured after setting the width, which can change the height
		const height = this.panel.offsetHeight
		const spaceBelow = window.innerHeight - rect.bottom - anchorGap - edgeMargin
		const spaceAbove = rect.top - anchorGap - edgeMargin
		this.above = height > spaceBelow && spaceAbove > spaceBelow
		this.panel.classList.toggle("above", this.above)
		this.panel.style.top = this.above
			? `${rect.top - anchorGap - height}px`
			: `${rect.bottom + anchorGap}px`

		const arrowLeft = Math.max(
			edgeMargin + arrowSize,
			Math.min(anchorCenter - left, width - edgeMargin - arrowSize)
		)
		// The arrow is positioned inside the panel's 1px border
		this.arrow.style.left = `${arrowLeft - arrowSize - 1}px`
		// Grow out of the arrow
		this.panel.style.transformOrigin = `${arrowLeft}px ${this.above ? "100%" : "0"}`
	}

	private documentClick = (event: MouseEvent) => {
		if (!this.visible) return

		const path = event.composedPath()
		const anchor = this.getAnchorElement()

		// The anchor toggles the flyout itself
		if (anchor != null && path.includes(anchor)) return

		const item = path.find(
			node => node instanceof Element && node.localName == "dav-flyout-item"
		) as Element

		if (item != null && path.includes(this)) {
			if (!item.hasAttribute("disabled")) this.dismiss()
		} else if (!path.includes(this)) {
			this.dismiss()
		}
	}

	private documentKeyDown = (event: KeyboardEvent) => {
		if (!this.visible || event.key != "Escape") return

		this.dismiss()
		;(this.getAnchorElement() as HTMLElement)?.focus?.()
	}

	private dismiss() {
		this.dispatchEvent(new CustomEvent("dismiss"))
	}

	getHeader() {
		if (this.headline.length == 0 && this.imageSrc.length == 0) return

		return html`
			<div class="header">
				${this.imageSrc.length > 0
					? html`
							<img
								class="header-image"
								src=${this.imageSrc}
								alt=""
								width="40"
								height="40"
							/>
						`
					: null}

				<div class="header-text">
					${this.headline.length > 0
						? html`<p class="headline">${this.headline}</p>`
						: null}
					${this.subhead.length > 0
						? html`<p class="subhead">${this.subhead}</p>`
						: null}
				</div>
			</div>
		`
	}

	render() {
		return html`
			<div
				class=${classMap({ flyout: true, open: this.open })}
				role="menu"
				aria-label=${this.headline}
			>
				<div class="arrow"></div>
				${this.getHeader()}

				<div class="items">
					<slot></slot>
				</div>
			</div>
		`
	}
}
