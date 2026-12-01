import type { ConfirmOptions } from "../components/ConfirmationModal/types";
import type { TranslatableTextGroupField } from "../components/TranslatableText/types";
import { useLocale } from "@nuxt/ui/composables";
import { computed, provide, shallowRef } from "vue";
import { TRANSLATABLE_TEXT_GROUP } from "../components/TranslatableText/types";
import { useConfirm } from "./useConfirm";

/**
 * Called by a form: every STranslatableText rendered inside it joins the group on its own.
 * `blocked` disables Save; `ensureUpToDate()` runs first on Save and resolves false when it must not go on.
 */
export function useTranslatableTextGroup(confirmOptions?: ConfirmOptions) {
	const { t } = useLocale();
	const { confirm } = useConfirm();

	const fields = shallowRef<TranslatableTextGroupField[]>([]);

	provide(TRANSLATABLE_TEXT_GROUP, {
		register: (field) => {
			fields.value = [...fields.value, field];
			return () => {
				fields.value = fields.value.filter((registered) => registered !== field);
			};
		}
	});

	const blocked = computed(() => fields.value.some((field) => field.blocked.value));
	const outdated = computed(() => fields.value.some((field) => field.outdated.value.length));

	// Out-of-date translations are offered an AI update; false when the user stays, or an update failed
	// (the field shows which language)
	async function ensureUpToDate() {
		const stale = fields.value.filter((field) => field.outdated.value.length);
		if (!stale.length) return true;

		const update = await confirm({
			title: t("sTranslatableText.staleTitle"),
			message: t("sTranslatableText.saveStaleMessage"),
			headerIcon: "ph:warning",
			...confirmOptions,
			confirmProps: { label: t("sTranslatableText.update"), icon: "ph:magic-wand", ...confirmOptions?.confirmProps }
		});
		if (!update) return false;

		await Promise.all(stale.map((field) => field.updateOutdated()));
		return !blocked.value;
	}

	return { blocked, outdated, ensureUpToDate };
}
