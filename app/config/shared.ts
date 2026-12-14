/**
 * Smartness disabled treatment for form fields (input, select, select menu, …).
 *
 * Nuxt UI signals `disabled` by lowering opacity; the Smartness design system
 * instead greys the control out with a flat surface. These classes must be
 * appended to the theme's `variants.variant` entry — NOT to `slots.base` —
 * because Nuxt UI sets `disabled:bg-default` / `disabled:bg-elevated` there and
 * variant classes are emitted after base ones, so a `slots.base` override loses.
 */
export const DISABLED_FIELD = "disabled:bg-primary-50 disabled:text-muted disabled:opacity-100";

/**
 * The `ghost` variant additionally carries `dark:disabled:bg-transparent`, which
 * tailwind-merge keeps alongside the unprefixed override — so it needs its own pair.
 */
export const DISABLED_FIELD_GHOST = `${DISABLED_FIELD} dark:disabled:bg-primary-50`;

/**
 * Same treatment for segmented date/time fields (UInputDate, UInputTime). Their
 * root is a Reka `DateFieldRoot`/`TimeFieldRoot` `<div>`, which never matches
 * `:disabled` — it flags the state with `data-disabled` instead.
 */
export const DISABLED_SEGMENTED_FIELD = "data-disabled:bg-primary-50 data-disabled:text-muted data-disabled:opacity-100";

/**
 * Disabled selection controls (switch, checkbox, radio, chips) keep Nuxt UI's native
 * opacity fade: the indicator stays in its colour. Only the row of the `card` / `table`
 * variants goes grey, so the colour is left on the indicator alone. The layer tints a
 * checked row with `hover:bg-${c}-50 has-data-[state=checked]:bg-${c}-50
 * has-data-[state=checked]:outline-${c}-600` and Nuxt UI adds
 * `has-data-[state=checked]:border-${c}`.
 *
 * Must go in `compoundVariants` as `{ disabled: true, class: … }`, after the colour
 * compounds: compound variants are emitted in array order and after `variants`.
 *
 * Every value below must stay a literal class string: Tailwind scans these files
 * as plain text, so a class assembled by interpolation is never generated.
 */
export const DISABLED_CARD = {
	surface: "hover:bg-primary-50 has-data-[state=checked]:bg-primary-50 has-data-[state=checked]:outline-primary-200 has-data-[state=checked]:border-primary-200",
	/** UCheckbox puts the card border on its own `root`, not on the group's `item`. */
	border: "has-data-[state=checked]:border-primary-200"
};
