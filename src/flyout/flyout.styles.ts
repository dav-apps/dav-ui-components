import { css } from "@lit/reactive-element"

export const flyoutStyles = css`
	:host {
		display: contents;
	}

	.flyout {
		display: none;
		position: fixed;
		z-index: 20;
		box-sizing: border-box;
		padding: 8px;
		background-color: var(--dav-color-surface-container-high);
		color: var(--dav-color-on-surface);
		border: 1px solid rgb(var(--dav-color-outline-rgb), 0.15);
		border-radius: 16px;
		box-shadow:
			0 2px 8px rgb(var(--dav-color-shadow-rgb), 0.12),
			0 16px 48px rgb(var(--dav-color-shadow-rgb), 0.3);
		font-family: var(--dav-font);
	}

	.flyout[popover] {
		inset: auto;
		margin: 0;
		overflow: visible;
	}

	.flyout.open {
		display: block;
	}

	.flyout:not(.open) {
		pointer-events: none;
	}

	/* Arrow pointing to the anchor */
	.arrow {
		position: absolute;
		top: -7px;
		width: 12px;
		height: 12px;
		box-sizing: border-box;
		background-color: var(--dav-color-surface-container-high);
		border-top: 1px solid rgb(var(--dav-color-outline-rgb), 0.15);
		border-left: 1px solid rgb(var(--dav-color-outline-rgb), 0.15);
		transform: rotate(45deg);
	}

	/* Below the panel, pointing down to the anchor */
	.flyout.above .arrow {
		top: auto;
		bottom: -7px;
		border: none;
		border-bottom: 1px solid rgb(var(--dav-color-outline-rgb), 0.15);
		border-right: 1px solid rgb(var(--dav-color-outline-rgb), 0.15);
	}

	.header {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 8px 8px 12px;
		margin-bottom: 4px;
		border-bottom: 1px solid rgb(var(--dav-color-outline-rgb), 0.15);
	}

	.header-image {
		flex-shrink: 0;
		border-radius: 50%;
		object-fit: cover;
	}

	.header-text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.headline,
	.subhead {
		margin: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.headline {
		font-size: 16px;
		font-weight: 600;
	}

	.subhead {
		font-size: 13px;
		color: var(--dav-color-on-surface-variant);
	}

	.items {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
`
