import type { ButtonProps } from "@nuxt/ui";
import type { SuiteProductKey } from "../../types/suite";

export interface SUpsellCardProps {
	/** Shows the product logo and fills the features title and the CTA label with the product name. */
	product?: SuiteProductKey
	title?: string
	description?: string
	/** Defaults to "With {product} you can:" when `product` is set. */
	featuresTitle?: string
	features?: string[]
	/** Bottom lemon button, rendered only when given. Defaults to "Activate {product}" when `product` is set. */
	cta?: ButtonProps
	/** Top-right outline button, rendered only when given. Defaults to "Learn more". */
	learnMore?: ButtonProps
	/** Shows the dismiss button: the card closes until it is mounted again. */
	close?: boolean | ButtonProps
}
