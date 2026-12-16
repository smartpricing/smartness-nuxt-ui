import { en } from "@nuxt/ui/locale";
import { extendSmartnessLocale } from "./_extend";

export default extendSmartnessLocale(en, {
	sTopBar: {
		ctaLabel: "Unlock full potential",
		makeAWishLabel: "Make a wish",
		helpCenterLabel: "Resource center"
	},
	sAppPage: {
		backLabel: "",
		howDoesItWorkLabel: "How does it work?"
	},
	sNavigationProducts: {
		otherSmartProducts: "Other Smartness products",
		administration: "Administration"
	},
	sUpsellCard: {
		featuresTitle: "With {product} you can:",
		activate: "Activate {product}",
		learnMore: "Learn more"
	},
	sMultiSelect: {
		search: "Search...",
		selectAll: "Select all",
		empty: "No results",
		selected: "{n} selected"
	},
	sActionsGroup: {
		actions: "Actions",
		selected: "{n} selected"
	},
	sStepper: {
		optional: "Optional",
		missingValue: "Missing value"
	},
	sAuthFormCard: {
		brandAlt: "Smartness",
		supportPrompt: "Need help?"
	},
	sSlider: {
		from: "from",
		to: "to"
	},
	sActions: {
		clear: "Clear",
		today: "Today",
		previous: "Previous",
		next: "Next",
		close: "Close",
		retry: "Try again"
	},
	sDatePicker: {
		openCalendar: "Open calendar"
	},
	sRangeDatePicker: {
		openCalendar: "Select a date range",
		custom: "Custom range",
		past: "Past",
		future: "Future",
		presets: {
			last7Days: "Last 7 days",
			last30Days: "Last 30 days",
			thisMonth: "This month",
			last3Months: "Last 3 months",
			last12Months: "Last 12 months",
			next7Days: "Next 7 days",
			next30Days: "Next 30 days",
			next3Months: "Next 3 months",
			next6Months: "Next 6 months",
			next12Months: "Next 12 months"
		}
	},
	sExitConfirmation: {
		title: "Unsaved Changes",
		message: "You have unsaved changes. Are you sure you want to leave?",
		confirm: "Leave page",
		cancel: "Stay on page"
	},
	sConfirmModal: {
		message: "Are you sure?",
		confirm: "Confirm",
		cancel: "Cancel",
		actionFailed: "Something went wrong. Try again."
	},
	sTranslatableText: {
		primary: "Primary",
		required: "Required",
		active: "Active",
		inactive: "Not active",
		outOfDate: "Out of date: the source text has changed",
		manage: "Manage",
		showMore: "Show {n} more",
		showLess: "Show less",
		refine: "Rewrite with AI",
		retranslate: "Translate again",
		update: "Update translations with AI",
		translatedNote: "Translated with AI. Review it before saving.",
		refinedNote: "Re-written with AI. Review it before saving.",
		inactiveHint: "Enable it to show this translation, or the content falls back to {language}.",
		requiredEmpty: "This text is required in {language}.",
		staleTitle: "The source content has changed",
		staleMessage: "Update the translations for all languages so this one matches the text guests read in {language}.",
		failed: "These translations could not be generated: {languages}.",
		refineFailed: "The text could not be rewritten.",
		manageTitle: "Manage languages",
		manageInfo: "This choice is saved in the company settings: every translated text uses the same set of languages.",
		search: "Search a language",
		selectAll: "Select all",
		empty: "No languages found",
		clearAll: "Clear all languages",
		clearAllTitle: "Clear this text in every language?",
		clearAllMessage: "The text and all its translations will be deleted. You can't undo this.",
		clearAllConfirm: "Clear all",
		characterCount: "{count} / {max} characters",
		tooLong: "Use at most {max} characters per language. Too long: {languages}.",
		tooLongChip: "Too long",
		outdatedTitle: "The translations are out of date",
		outdatedMessage: "You changed the text in {language}. In the selected languages guests would still read the previous text.",
		outdatedBack: "Back to editing",
		outdatedConfirm: "Update and continue",
		outdatedFailed: "The translations could not be updated. Try again or go back to editing: nothing was saved.",
		optional: "(optional)",
		fieldsTitle: "Texts in {language}",
		fieldsPrimary: "Source language: editing a field makes only its own translations out of date.",
		fieldsSummary: "Fields to update: {n} of {total}.",
		fieldsUpToDate: "Every field is up to date.",
		fieldsStale: "Fields to update: {n}",
		fieldStale: "The {language} text has changed: this field is out of date.",
		updateField: "Update this field"
	}
});
