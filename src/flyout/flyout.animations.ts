/** above: the panel opens above its anchor and moves in from below */
export function flyoutIn(panel: HTMLElement, above: boolean): Animation {
	return panel.animate(
		[
			{ transform: `scale(0.96) translateY(${above ? 4 : -4}px)`, opacity: 0 },
			{ transform: "none", opacity: 1 }
		],
		{
			duration: 180,
			easing: "cubic-bezier(0.1, 0.9, 0.2, 1)"
		}
	)
}

export function flyoutOut(panel: HTMLElement, above: boolean): Animation {
	return panel.animate(
		[
			{ transform: "none", opacity: 1 },
			{ transform: `scale(0.96) translateY(${above ? 4 : -4}px)`, opacity: 0 }
		],
		{
			duration: 140,
			easing: "cubic-bezier(0.4, 0, 1, 1)",
			fill: "forwards"
		}
	)
}
