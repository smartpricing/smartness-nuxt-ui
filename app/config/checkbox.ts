import { DISABLED_CARD } from "./shared";

export default {
	defaultVariants: {
		color: "secondary"
	},
	variants: {
		variant: {
			chip: {
				base: "sr-only",
				label: "text-inherit",
				// A chip is a single minimal token
				description: "hidden"
			}
		}
	},
	compoundVariants: [
		{
			variant: "chip",
			class: {
				wrapper: "ms-0 me-0"
			}
		},
		// Tailwind v4 dropped the UA `cursor: pointer` on interactive elements.
		{
			disabled: false,
			class: {
				base: "cursor-pointer",
				label: "cursor-pointer"
			}
		},
		// Kept last: compound variants are emitted in array order, so this has to
		// come after every colour compound it is meant to grey out.
		{
			disabled: true,
			variant: "card",
			class: {
				root: DISABLED_CARD.border
			}
		}
	]
};
