module.exports = {
	name: "Flyout",
	description:
		"A panel below the element it belongs to, with an arrow pointing to it, e.g. an account menu at the profile button in a header. Fill it with FlyoutItems. Dispatches dismiss when the user clicks outside, clicks an item or presses Escape.",
	properties: [
		{
			name: "visible",
			type: "Boolean",
			values: "true / false"
		},
		{
			name: "anchor",
			type: "String",
			description:
				"Id of the element the flyout belongs to. Without it, the previous sibling is used."
		},
		{
			name: "align",
			type: "String",
			values: `"start", "center", "end"`,
			description: "Which edge of the anchor the panel lines up with. Default: end"
		},
		{
			name: "headline",
			type: "String"
		},
		{
			name: "subhead",
			type: "String"
		},
		{
			name: "imageSrc",
			type: "String"
		},
		{
			name: "width",
			type: "Number"
		}
	],
	examples: [
		{
			title: "Account menu",
			controller: function (element) {
				const button = element.querySelector("dav-icon-button")
				const flyout = element.querySelector("dav-flyout")

				button.onclick = () => {
					flyout.visible = !flyout.visible
					button.selected = flyout.visible
				}

				flyout.addEventListener("dismiss", () => {
					flyout.visible = false
					button.selected = false
				})
			},
			template: `
				<div style="display: flex; justify-content: flex-end">
					<dav-icon-button id="account-button" aria-label="Account">
						<i class="fa-solid fa-circle-user"></i>
					</dav-icon-button>
					<dav-flyout
						anchor="account-button"
						headline="Edward Payson Roe"
						subhead="edward@example.com"
						imageSrc="https://dav-backend.fra1.cdn.digitaloceanspaces.com/49a47350-4aa0-4be2-8e45-33f815bab768"
					>
						<dav-flyout-item selected>
							<i slot="icon" class="fa-solid fa-circle-user"></i>
							My account
						</dav-flyout-item>
						<dav-flyout-item>
							<i slot="icon" class="fa-solid fa-code"></i>
							Developer dashboard
						</dav-flyout-item>
						<dav-flyout-item>
							<i slot="icon" class="fa-solid fa-arrow-right-from-bracket"></i>
							Log out
						</dav-flyout-item>
					</dav-flyout>
				</div>
			`
		},
		{
			title: "Flyout without header",
			controller: function (element) {
				const button = element.querySelector("dav-button")
				const flyout = element.querySelector("dav-flyout")

				button.onclick = () => (flyout.visible = !flyout.visible)
				flyout.addEventListener("dismiss", () => (flyout.visible = false))
			},
			template: `
				<dav-button>Open</dav-button>
				<dav-flyout align="start" width="220">
					<dav-flyout-item href="https://dav-apps.tech" target="_blank">
						Website
					</dav-flyout-item>
					<dav-flyout-item>Settings</dav-flyout-item>
					<dav-flyout-item disabled>Not available</dav-flyout-item>
				</dav-flyout>
			`
		}
	]
}
