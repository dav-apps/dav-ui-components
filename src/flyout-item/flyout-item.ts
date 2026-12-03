import { LitElement, html } from "lit"
import { customElement, property, state } from "lit/decorators.js"
import { classMap } from "lit/directives/class-map.js"
import { ifDefined } from "lit/directives/if-defined.js"
import { Settings } from "../types.js"
import {
	setThemeColorVariables,
	subscribeSettingsChange,
	unsubscribeSettingsChange
} from "../utils.js"
import { globalStyles } from "../styles.js"
import { flyoutItemStyles } from "./flyout-item.styles.js"

export const flyoutItemTagName = "dav-flyout-item"

/** An entry of a dav-flyout, a link with href, otherwise a button */
@customElement(flyoutItemTagName)
export class FlyoutItem extends LitElement {
	static styles = [globalStyles, flyoutItemStyles]
	static shadowRootOptions = {
		...LitElement.shadowRootOptions,
		delegatesFocus: true
	}

	@property() href: string = ""
	@property() target: string = ""
	@property({ type: Boolean, reflect: true }) selected: boolean = false
	@property({ type: Boolean, reflect: true }) disabled: boolean = false

	// Without an icon the label starts at the left edge instead of after a gap
	@state() private hasIcon: boolean = false

	connectedCallback() {
		super.connectedCallback()
		subscribeSettingsChange(this.settingsChange)
		this.addEventListener("click", this.clickCapture, true)
	}

	disconnectedCallback() {
		super.disconnectedCallback()
		unsubscribeSettingsChange(this.settingsChange)
		this.removeEventListener("click", this.clickCapture, true)
	}

	settingsChange = (settings: Settings) => {
		setThemeColorVariables(this.style, settings.theme)
	}

	// A disabled item swallows the click, so neither the app nor the flyout reacts
	private clickCapture = (event: MouseEvent) => {
		if (!this.disabled) return

		event.preventDefault()
		event.stopImmediatePropagation()
	}

	private iconSlotChange(event: Event) {
		this.hasIcon =
			(event.target as HTMLSlotElement).assignedElements().length > 0
	}

	getContent() {
		return html`
			<span class="icon-container" ?hidden=${!this.hasIcon}>
				<slot name="icon" @slotchange=${this.iconSlotChange}></slot>
			</span>
			<span class="label">
				<slot></slot>
			</span>
		`
	}

	render() {
		const classes = classMap({
			"flyout-item": true,
			selected: this.selected,
			disabled: this.disabled
		})

		if (this.href.length > 0 && !this.disabled) {
			return html`
				<a
					class=${classes}
					href=${this.href}
					target=${ifDefined(this.target || undefined)}
					role="menuitem"
					aria-current=${ifDefined(this.selected ? "page" : undefined)}
				>
					${this.getContent()}
				</a>
			`
		}

		return html`
			<button
				class=${classes}
				role="menuitem"
				aria-disabled=${this.disabled ? "true" : "false"}
				aria-current=${ifDefined(this.selected ? "page" : undefined)}
			>
				${this.getContent()}
			</button>
		`
	}
}
