module.exports = {
	name: "FlyoutItem",
	description:
		"An entry of a Flyout. The label goes into the default slot, an icon into the icon slot. Renders a link when href is set, otherwise a button.",
	properties: [
		{
			name: "href",
			type: "String"
		},
		{
			name: "target",
			type: "String"
		},
		{
			name: "selected",
			type: "Boolean",
			values: "true / false",
			description: "Highlights the item, e.g. the page that is currently open"
		},
		{
			name: "disabled",
			type: "Boolean",
			values: "true / false"
		}
	],
	examples: [
		{
			title: "FlyoutItems",
			template: `
				<div style="display: flex; flex-direction: column; gap: 4px; width: 260px">
					<dav-flyout-item>
						<i slot="icon" class="fa-solid fa-circle-user"></i>
						My account
					</dav-flyout-item>
					<dav-flyout-item selected>
						<i slot="icon" class="fa-solid fa-gear"></i>
						Settings
					</dav-flyout-item>
					<dav-flyout-item href="https://dav-apps.tech" target="_blank">
						<i slot="icon" class="fa-solid fa-arrow-up-right"></i>
						Website
					</dav-flyout-item>
					<dav-flyout-item disabled>
						<i slot="icon" class="fa-solid fa-ban"></i>
						Not available
					</dav-flyout-item>
				</div>
			`
		}
	]
}
