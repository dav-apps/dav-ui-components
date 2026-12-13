module.exports = {
	name: "Textfield",
	properties: [
		{
			name: "value",
			type: "String"
		},
		{
			name: "label",
			type: "String"
		},
		{
			name: "placeholder",
			type: "String"
		},
		{
			name: "disabled",
			type: "Boolean",
			values: "true / false"
		},
		{
			name: "required",
			type: "Boolean",
			values: "true / false"
		},
		{
			name: "type",
			type: "String"
		},
		{
			name: "autocomplete",
			type: "String"
		},
		{
			name: "autofocus",
			type: "Boolean",
			values: "true / false"
		},
		{
			name: "noArrows",
			type: "Boolean",
			values: "true / false"
		},
		{
			name: "min",
			type: "Number"
		},
		{
			name: "max",
			type: "Number"
		},
		{
			name: "errorMessage",
			type: "String"
		},
		{
			name: "aria-label",
			type: "String",
			values: "Accessible name of the input, for a textfield without label"
		}
	],
	examples: [
		{
			title: "Default Textfield",
			template: `
				<dav-textfield
					value="Monty"
					label="Name"
					placeholder="Your name"
					autocomplete="given-name"
				></dav-textfield>
			`
		},
		{
			title: "Required Textfield",
			template: `
				<dav-textfield
					label="Name"
					placeholder="Your name"
					autocomplete="given-name"
					required
				></dav-textfield>
			`
		},
		{
			title: "Disabled required Textfield",
			template: `
				<dav-textfield
					value="Monty"
					label="Name"
					required
					disabled
				></dav-textfield>
			`
		},
		{
			title: "Disabled Textfield",
			template: `
				<dav-textfield
					value="Monty"
					label="Name"
					placeholder="Your name"
					autocomplete="given-name"
					disabled
				></dav-textfield>
			`
		},
		{
			title: "Textfield with error",
			template: `
				<dav-textfield
					value="Monty"
					label="Name"
					placeholder="Your name"
					autocomplete="given-name"
					errorMessage="Please enter your real name"
				></dav-textfield>
			`
		},
		{
			title: "Textfield for numeric values only",
			template: `
				<dav-textfield
					value="20"
					label="Age"
					placeholder="Your age"
					type="number"
					min="10"
					max="100"
				></dav-textfield>
			`
		}
	]
}
