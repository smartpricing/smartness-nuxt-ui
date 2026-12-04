import type { ButtonProps } from "@nuxt/ui";
import type { MaybeRefOrGetter, Ref } from "vue";
import type { TranslatableText, TranslatableTextGroupField, TranslatableTextScope, TranslateFunction } from "../components/TranslatableText/types";
import { useLocale } from "@nuxt/ui/composables";
import SConfirmModal from "../components/ConfirmationModal/SConfirmModal.vue";
import { TRANSLATABLE_TEXT_GROUP } from "../components/TranslatableText/types";
import { withTranslations } from "../components/TranslatableText/useTranslatableText";
import { emptyRequiredTranslations, outdatedTranslations, staleTranslations, writtenLanguage } from "../utils/translatable-text";

/** One text of the page, with what its STranslatableText gets: the group reads and updates the data, not the component */
export interface TranslatableTextGroupText {
	/** The text's v-model, writable: e.g. `toRef(form, "description")` */
	model: Ref<TranslatableText | undefined>
	languages: readonly string[]
	requiredLanguages?: readonly string[]
	/** The language it is written in while `model` has none, as the component's `primaryLanguage` */
	primaryLanguage?: string
	translate: TranslateFunction
	/** As the component's `maxLength`: a longer language blocks saving */
	maxLength?: number
	/** A read-only text: never checked, blocking nor rewritten, as the component does not offer to update it */
	disabled?: boolean
}

/** The dialog's buttons, e.g. their `data-testid` */
export interface TranslatableTextGroupConfirmOptions {
	confirmProps?: ButtonProps
	cancelProps?: ButtonProps
}

export interface TranslatableTextGroup {
	/**
	 * Saving now would store an incomplete text: a required language empty, a language over `maxLength`, or (on a
	 * mounted STranslatableText) a translation under way or failed. Disables the page's main action.
	 */
	blocked: ComputedRef<boolean>
	/** Whether any text of the page, passed or mounted, has an out-of-date translation guests can read */
	stale: ComputedRef<boolean>
	/**
	 * Translates again every out-of-date translation of the page; true when none is left out of date and nothing blocks
	 * saving. Rejects with the service's error when a translation call fails.
	 */
	update: () => Promise<boolean>
	/**
	 * Before the page's main action ("Avanti", "Salva"): true at once when every published translation is up to date.
	 * Otherwise one dialog for the whole page: "Aggiorna e continua" updates them all and answers whether saving can go
	 * on (false when a text is still blocked, e.g. an answer over `maxLength`, which its field then shows); "Torna alla
	 * modifica" or × answer false. A failed translation call keeps the dialog open with the error.
	 */
	ensureUpToDate: (options?: TranslatableTextGroupConfirmOptions) => Promise<boolean>
}

/**
 * The page's translatable texts, checked together before its main action. It reads the texts the page passes, as
 * UForm validates its state: a text in a hidden tab or under a `v-if` counts as much as one on screen. The
 * STranslatableText below the caller add what is not in the data: their translations under way or failed, and the
 * out-of-date ones of a product that keeps only `texts` (no digests to read). Such a product can pass `() => []` and
 * rely on the mounted texts alone: a text no longer mounted is not checked.
 */
export function useTranslatableTextGroup(texts: MaybeRefOrGetter<readonly TranslatableTextGroupText[]>): TranslatableTextGroup {
	const overlay = useOverlay();
	const { t, code: localeCode } = useLocale();

	const valueOf = (text: TranslatableTextGroupText): TranslatableText | undefined => {
		const value = text.model.value;
		// The component's rule: a text stored without `language` is written in the primary one, or the first with text
		const language = writtenLanguage(value, text.primaryLanguage);
		return value && language ? { ...value, language } : undefined;
	};
	const scopeOf = (text: TranslatableTextGroupText): TranslatableTextScope =>
		({ languages: text.languages, requiredLanguages: text.requiredLanguages });

	const staleTexts = () => toValue(texts).filter((text) => {
		const value = valueOf(text);
		return !text.disabled && !!value && staleTranslations(value, scopeOf(text)).length > 0;
	});
	const fields = shallowRef<TranslatableTextGroupField[]>([]);
	const staleFields = () => fields.value.filter((field) => !!field.stale?.value.length);
	const stale = computed(() => staleTexts().length > 0 || staleFields().length > 0);

	provide(TRANSLATABLE_TEXT_GROUP, {
		register: (field) => {
			fields.value = [...fields.value, field];
			return () => {
				fields.value = fields.value.filter((registered) => registered !== field);
			};
		}
	});

	// The same rules as the component's `blocked`, read from the data; what is under way only a mounted text knows
	const lengthOf = (text: string | undefined) => Array.from(text ?? "").length;
	const blocked = computed(() => fields.value.some((field) => field.pending.value.length || field.failed.value.length)
		|| toValue(texts).some((text) => {
			const value = valueOf(text);
			if (text.disabled || !value) return false;
			const { maxLength } = text;
			return emptyRequiredTranslations(value, scopeOf(text)).length > 0
				|| (!!maxLength && Object.values(value.texts).some((written) => lengthOf(written) > maxLength));
		}));

	// What "Update translations" does for one text, written back the same way: an answer lands only on the text it was
	// made from, and a translation edited meanwhile keeps the edit (the guards a mounted component applies too)
	async function updateText(text: TranslatableTextGroupText) {
		const asking = valueOf(text);
		if (!asking) return;
		const sent = asking.texts[asking.language] ?? "";
		const codes = outdatedTranslations(asking, scopeOf(text));
		const asked = Object.fromEntries(codes.map((code) => [code, asking.texts[code]]));
		// A failed call rejects with the service's own error: the dialog shows it, and the app's error handler gets the cause
		const answer = await text.translate({ text: sent, from: asking.language, to: codes, fresh: true });
		const now = valueOf(text);
		if (!now || (now.texts[now.language] ?? "").trim() !== sent.trim()) return;
		text.model.value = withTranslations(now, sent, codes, answer, asked).value;
	}

	// One text after the other: each answer reaches the page through its model, and two landing in the same tick
	// would write over each other where the page spreads its fields
	async function update() {
		for (const text of staleTexts()) {
			await updateText(text);
			await nextTick();
		}
		// The mounted texts the data could not tell about: after the ones above, so a text passed and mounted is
		// translated once
		for (const field of staleFields()) {
			await field.updateOutdated?.();
			await nextTick();
		}
		// The component keeps a failed call as `failed` instead of throwing: the dialog has to show it
		if (fields.value.some((field) => field.failed.value.length)) throw new Error("Translation failed");
		// Up to date is not enough: an answer longer than `maxLength` blocks saving as much as an old translation
		return !stale.value && !blocked.value;
	}

	// The dialog lives in the app's overlays, not in the page: leaving the page answers no
	let open: { close: (value: boolean) => void } | null = null;
	onScopeDispose(() => open?.close(false));

	async function ensureUpToDate(options: TranslatableTextGroupConfirmOptions = {}) {
		const first = staleTexts()[0];
		const firstField = staleFields()[0];
		if (!first && !firstField) return true;
		let language = first ? valueOf(first)!.language : (firstField!.language?.value ?? "");
		try {
			language = new Intl.DisplayNames([localeCode.value], { type: "language" }).of(language) ?? language;
		} catch {
			// Not a valid language tag: named as it is, with tag characters only, since SConfirmModal renders its message as HTML
			language = language.replace(/[^\w-]/g, "");
		}
		const modal = overlay.create(SConfirmModal, { destroyOnClose: true });
		open = modal;
		try {
			// × closes the modal with no answer: only "Aggiorna e continua" is a yes
			const confirmed = (await modal.open({
				message: t("sTranslatableText.outdatedMessage", { language }),
				headerIcon: "ph:warning",
				errorMessage: t("sTranslatableText.outdatedFailed"),
				modalProps: { title: t("sTranslatableText.outdatedTitle") },
				confirmProps: { label: t("sTranslatableText.outdatedConfirm"), icon: "ph:magic-wand", ...options.confirmProps },
				cancelProps: { label: t("sTranslatableText.outdatedBack"), ...options.cancelProps },
				// Only a failed call is an error: a text still blocked after the update is answered below, not thrown
				action: async () => {
					await update();
				}
			})) === true;
			return confirmed && !stale.value && !blocked.value;
		} finally {
			open = null;
		}
	}

	return { blocked, stale, update, ensureUpToDate };
}
