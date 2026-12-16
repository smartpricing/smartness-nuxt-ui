export const PRODUCTS = [
	{
		value: "pms",
		label: "SmartPms"
	},
	{
		value: "pricing",
		label: "SmartPricing"
	},
	{
		value: "chat",
		label: "SmartChat"
	},
	{
		value: "connect",
		label: "SmartConnect"
	},
	{
		value: "pay",
		label: "SmartPay"
	}
] as const;

export const ADMIN_ITEM = {
	value: "administration",
	icon: "ph:gear-bold"
} as const;

export type SuiteProductKey = (typeof PRODUCTS)[number]["value"];

export type SuiteProduct = SuiteProductKey | typeof ADMIN_ITEM["value"];
