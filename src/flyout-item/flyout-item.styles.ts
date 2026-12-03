import { css } from "@lit/reactive-element"

export const flyoutItemStyles = css`
	:host {
		display: block;
	}

	.flyout-item {
		display: flex;
		align-items: center;
		gap: 12px;
		width: 100%;
		box-sizing: border-box;
		padding: 10px 12px;
		border: none;
		/* Pill shape like dav-sidenav-item, state layers like dav-icon-button */
		border-radius: 20px;
		background-color: transparent;
		color: var(--dav-color-on-surface);
		font-family: var(--dav-font);
		font-size: 16px;
		text-align: start;
		text-decoration: none;
		cursor: pointer;
		transition: background-color 200ms;
	}

	.flyout-item:not(.disabled):hover {
		background-color: rgb(var(--dav-color-on-surface-rgb), 0.08);
	}

	.flyout-item:not(.disabled):active {
		background-color: rgb(var(--dav-color-on-surface-rgb), 0.12);
	}

	.flyout-item:focus-visible {
		outline: 2px solid var(--dav-color-primary);
		outline-offset: -2px;
	}

	.flyout-item.selected {
		background-color: rgb(var(--dav-color-primary-rgb), 0.12);
		font-weight: 600;
	}

	.flyout-item.selected:not(.disabled):hover {
		background-color: rgb(var(--dav-color-primary-rgb), 0.16);
	}

	.flyout-item.disabled {
		cursor: not-allowed;
		color: rgb(var(--dav-color-on-surface-rgb), 0.38);
	}

	.icon-container {
		display: flex;
		justify-content: center;
		width: 18px;
		font-size: 16px;
		color: var(--dav-color-primary);
	}

	.icon-container[hidden] {
		display: none;
	}

	.flyout-item.disabled .icon-container {
		color: inherit;
	}

	.icon-container ::slotted(svg) {
		width: 16px;
		height: 16px;
		fill: currentColor;
	}

	.label {
		flex: 1;
		min-width: 0;
	}
`
