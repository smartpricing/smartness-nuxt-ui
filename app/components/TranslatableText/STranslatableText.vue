<template>
	<div
		data-slot="root"
		:class="theme.root({ class: ui?.root })"
	>
		<STranslatableTextLanguages
			v-model:selected="selected"
			:languages="rows"
			:visible="visibleLanguages"
			:disabled="disabled"
			:language-button="languageButton"
			:language-switch="languageSwitch"
			:show-more-button="showMoreButton"
			:manage-button="manageButton"
			:clear-all-button="clearAllButton"
			:blank="blank"
			:attributes="attributes"
			:class="theme.languages({ class: ui?.languages })"
			v-bind="attributes?.languages"
			@toggle="onToggle"
			@manage="manageOpen = true"
			@clear-all="offerClearAll"
		/>

		<div
			data-slot="content"
			:class="theme.content({ class: ui?.content })"
		>
			<p
				v-if="inactiveHint"
				data-slot="hint"
				:class="theme.hint({ class: ui?.hint })"
				v-bind="attributes?.hint"
			>
				<UIcon
					name="ph:arrow-elbow-down-right"
					class="mt-0.5 size-4 shrink-0"
				/>
				{{ inactiveHint }}
			</p>

			<DefineRefineButton>
				<UTooltip
					:text="t('sTranslatableText.refine')"
					:content="tooltipContent(attributes, 'refine')"
				>
					<UButton
						color="neutral"
						variant="link"
						size="sm"
						icon="ph:magic-wand"
						:aria-label="t('sTranslatableText.refine')"
						:loading="pending.includes(language)"
						:disabled="disabled || !source.trim()"
						v-bind="refineButton"
						@click="refineSource"
					/>
				</UTooltip>
			</DefineRefineButton>
			<DefineRetranslateButton>
				<UTooltip
					:text="t('sTranslatableText.retranslate')"
					:content="tooltipContent(attributes, 'retranslate')"
				>
					<UButton
						color="neutral"
						variant="link"
						size="sm"
						icon="ph:magic-wand"
						:aria-label="t('sTranslatableText.retranslate')"
						:loading="pending.includes(current)"
						:disabled="disabled || !source.trim()"
						v-bind="buttonProps(retranslateButton)"
						@click="retranslate(current)"
					/>
				</UTooltip>
			</DefineRetranslateButton>

			<div class="flex flex-col gap-1">
				<div class="flex items-center justify-between gap-2">
					<label
						:for="sourceId"
						data-slot="label"
						:class="theme.label({ class: ui?.label })"
						v-bind="attributes?.label"
						data-test-value="source"
					>
						<slot
							name="label"
							v-bind="{ language, name: nameOf(language), source: true }"
						>
							{{ nameOf(language) }}
						</slot>
					</label>
					<!-- A custom editor has no trailing slot: the wand sits next to the label -->
					<RefineButton v-if="$slots.editor && refine && showsSource" />
				</div>
				<slot
					name="editor"
					v-bind="{
						id: sourceId,
						language,
						text: source,
						source: true,
						readonly: !showsSource,
						disabled,
						loading: pending.includes(language),
						invalid: sourceInvalid,
						update: (text: string) => setText(language, text),
					}"
				>
					<UTextarea
						:id="sourceId"
						:model-value="source"
						:rows="4"
						:variant="showsSource ? 'outline' : 'soft'"
						:readonly="!showsSource"
						:disabled="disabled"
						:loading="pending.includes(language)"
						:color="sourceInvalid ? 'error' : undefined"
						:highlight="sourceInvalid || undefined"
						:aria-invalid="sourceInvalid || undefined"
						v-bind="{ ...fieldAria, ...sourceTextarea }"
						@update:model-value="(text) => setText(language, String(text ?? ''))"
					>
						<template
							v-if="refine && showsSource"
							#trailing
						>
							<RefineButton />
						</template>
					</UTextarea>
				</slot>
				<p
					v-if="maxLength && showsSource"
					data-slot="counter"
					:class="theme.counter({ class: [ui?.counter, tooLong.includes(language) && 'text-error'] })"
					data-test-value="source"
				>
					{{ t("sTranslatableText.characterCount", { count: lengthOf(source), max: maxLength }) }}
				</p>
				<p
					v-if="showsSource && aiWritten.includes(language)"
					data-slot="note"
					:class="theme.note({ class: ui?.note })"
					v-bind="attributes?.note"
					data-test-value="refined"
				>
					<UIcon
						name="ph:magic-wand"
						class="size-3.5 shrink-0"
					/>
					{{ t("sTranslatableText.refinedNote") }}
				</p>
				<div
					v-if="outdated.length"
					class="mt-1 flex justify-end"
				>
					<UButton
						color="primary"
						variant="solid"
						size="sm"
						icon="ph:magic-wand"
						:label="t('sTranslatableText.update')"
						:loading="outdated.some((code) => pending.includes(code))"
						:disabled="disabled"
						v-bind="updateButton"
						@click="updateOutdated"
					/>
				</div>
			</div>

			<div
				v-if="!showsSource"
				class="flex flex-col gap-1"
			>
				<div class="flex items-center justify-between gap-2">
					<label
						:for="translationId"
						data-slot="label"
						:class="theme.label({ class: ui?.label })"
						v-bind="attributes?.label"
						data-test-value="translation"
					>
						<slot
							name="label"
							v-bind="{ language: current, name: nameOf(current), source: false }"
						>
							{{ nameOf(current) }}
						</slot>
					</label>
					<RetranslateButton v-if="$slots.editor && retranslateButton !== false" />
				</div>
				<slot
					name="editor"
					v-bind="{
						id: translationId,
						language: current,
						text: value.texts[current] ?? '',
						source: false,
						readonly: false,
						disabled,
						loading: pending.includes(current),
						invalid: invalidTranslation,
						update: (text: string) => setText(current, text),
					}"
				>
					<UTextarea
						:id="translationId"
						:model-value="value.texts[current] ?? ''"
						:rows="4"
						:disabled="disabled"
						:loading="pending.includes(current)"
						:color="invalidTranslation ? 'error' : undefined"
						:highlight="invalidTranslation || undefined"
						:aria-invalid="invalidTranslation || undefined"
						v-bind="translationTextarea"
						@update:model-value="(text) => setText(current, String(text ?? ''))"
					>
						<template
							v-if="retranslateButton !== false"
							#trailing
						>
							<RetranslateButton />
						</template>
					</UTextarea>
				</slot>
				<p
					v-if="maxLength"
					data-slot="counter"
					:class="theme.counter({ class: [ui?.counter, tooLong.includes(current) && 'text-error'] })"
					data-test-value="translation"
				>
					{{ t("sTranslatableText.characterCount", { count: lengthOf(value.texts[current]), max: maxLength }) }}
				</p>
				<p
					v-if="aiWritten.includes(current)"
					data-slot="note"
					:class="theme.note({ class: ui?.note })"
					v-bind="attributes?.note"
					data-test-value="translated"
				>
					<UIcon
						name="ph:magic-wand"
						class="size-3.5 shrink-0"
					/>
					{{ t("sTranslatableText.translatedNote") }}
				</p>
				<p
					v-if="emptyRequired.includes(current)"
					data-slot="error"
					:class="theme.error({ class: ui?.error })"
					v-bind="attributes?.error"
				>
					<UIcon
						name="ph:warning-circle"
						class="size-3.5 shrink-0"
					/>
					{{ t("sTranslatableText.requiredEmpty", { language: nameOf(current) }) }}
				</p>
			</div>

			<p
				v-if="tooLong.length"
				data-slot="error"
				:class="theme.error({ class: ui?.error })"
				v-bind="attributes?.error"
				data-test-value="too-long"
			>
				<UIcon
					name="ph:warning-circle"
					class="size-3.5 shrink-0"
				/>
				{{ t("sTranslatableText.tooLong", { max: maxLength ?? 0, languages: tooLong.map(nameOf).join(", ") }) }}
			</p>

			<UAlert
				v-for="failure in failures"
				:key="failure.key"
				color="error"
				variant="soft"
				orientation="horizontal"
				icon="ph:warning-circle"
				:description="failure.description"
				v-bind="attributes?.alert"
				:data-test-value="failure.key"
			>
				<template #actions>
					<UButton
						color="error"
						variant="outline"
						size="sm"
						icon="ph:arrows-clockwise"
						:label="t('sActions.retry')"
						:disabled="disabled"
						v-bind="retryButton"
						:data-test-value="failure.key"
						@click="failure.retry"
					/>
				</template>
			</UAlert>
		</div>

		<STranslatableTextManage
			v-model:open="manageOpen"
			:languages="languages"
			:options="manageOptions"
			:attributes="attributes"
			v-bind="manage"
			@update:languages="onManage"
		/>
	</div>
</template>

<script setup lang="ts">
	import type { Ref } from "vue";
	import type { STranslatableTextProps, STranslatableTextSlots, TranslatableText, TranslatableTextLanguage } from "./types";
	import { inputIdInjectionKey, useFormField, useLocale } from "@nuxt/ui/composables";
	import { tv } from "@nuxt/ui/utils/tv";
	import { createReusableTemplate } from "@vueuse/core";
	import { computed, inject, onBeforeUnmount, provide, shallowRef, useId } from "vue";
	import { useConfirm } from "../../composables/useConfirm";
	import { languageFlagIcon, SMARTNESS_LANGUAGES } from "../../utils/translatable-text";
	import STranslatableTextLanguages from "./STranslatableTextLanguages.vue";
	import STranslatableTextManage from "./STranslatableTextManage.vue";
	import { TRANSLATABLE_TEXT_GROUP } from "./types";
	import { buttonProps, tooltipContent, useTranslatableText } from "./useTranslatableText";

	const {
		primaryLanguage,
		availableLanguages = SMARTNESS_LANGUAGES,
		translate,
		refine,
		requiredLanguages,
		visibleLanguages = 5,
		debounce = 1000,
		disabled = false,
		emptyTranslations = "keep",
		autoTranslate = "always",
		maxLength,
		sourceTextarea,
		translationTextarea,
		languageButton,
		languageSwitch,
		manageButton = true,
		retranslateButton = true,
		refineButton,
		updateButton,
		showMoreButton,
		retryButton,
		manage,
		confirm: confirmOptions,
		clearAllButton = true,
		clearConfirm,
		attributes,
		ui
	} = defineProps<STranslatableTextProps>();

	defineSlots<STranslatableTextSlots>();

	// Each wand is defined once: inside the textarea, or next to the label with an #editor
	const [DefineRefineButton, RefineButton] = createReusableTemplate();
	const [DefineRetranslateButton, RetranslateButton] = createReusableTemplate();

	const model = defineModel<TranslatableText | undefined>();
	/** The organisation's languages: Manage writes them, the product persists them. */
	const languages = defineModel<string[]>("languages", { required: true });

	const theme = tv({
		slots: {
			root: "flex flex-col gap-4 sm:flex-row",
			languages: "w-full shrink-0 sm:w-36",
			content: "flex min-w-0 flex-1 flex-col gap-4 sm:border-s sm:border-default sm:ps-4",
			label: "text-sm font-medium text-default",
			note: "flex items-center gap-1 text-xs text-muted",
			error: "flex items-center gap-1 text-xs text-error",
			hint: "flex items-start gap-1 text-sm text-muted",
			counter: "text-end text-xs text-muted"
		}
	})();

	const { t, code: localeCode } = useLocale();
	const { confirm } = useConfirm();

	// The whole component is one form control: it takes the field's state (the inner switches, checkboxes
	// and inputs no longer turn red on a field error) and tells the form about every edit it makes,
	// translations and "Clear all" included, so a validation error clears without a blur
	const { color: fieldColor, ariaAttrs: fieldAria, emitFormInput } = useFormField();
	const fieldInvalid = computed(() => fieldColor.value === "error");

	const {
		language,
		value,
		source,
		translations,
		active,
		outdated,
		stale,
		blank,
		emptyRequired,
		pending,
		failed,
		refineFailed,
		aiWritten,
		setText,
		setActive,
		updateOutdated,
		retranslate,
		retry,
		refineSource,
		clearAll
	} = useTranslatableText({
		model,
		languages,
		primaryLanguage: () => primaryLanguage,
		requiredLanguages: () => requiredLanguages,
		translate: () => translate,
		refine: () => refine,
		debounce: () => debounce,
		disabled: () => disabled,
		blankIsMissing: () => emptyTranslations === "translate",
		fillOnEdit: () => autoTranslate === "on-edit",
		onChange: () => {
			emitFormInput();
		}
	});

	const lengthOf = (text: string | undefined) => Array.from(text ?? "").length;
	const tooLong = computed(() => {
		if (!maxLength) return [];
		return Object.keys(value.value.texts).filter((code) => lengthOf(value.value.texts[code]) > maxLength);
	});
	const sourceInvalid = computed(() => fieldInvalid.value || tooLong.value.includes(language.value));
	// Saving now would store an incomplete text
	const blocked = computed(() => !!(pending.value.length || failed.value.length || emptyRequired.value.length || tooLong.value.length));

	// Under useTranslatableTextGroup: what is under way or failed, which only a mounted text knows (the rest is data)
	const group = inject(TRANSLATABLE_TEXT_GROUP, null);
	// Also what is out of date: a product that keeps only `texts` has no digests in its data for the group to read
	const groupStale = computed(() => (disabled ? [] : stale.value));
	if (group) onBeforeUnmount(group.register({ pending, failed, language, stale: groupStale, updateOutdated }));

	const sourceId = useId();
	const translationId = useId();

	// Inside a form field every Nuxt UI control without an id takes the field's input id, so the
	// Manage checkboxes, the search box and the switches would all share one id and their labels
	// would toggle the wrong control. The field's label names the source text; every control in
	// here keeps an id of its own.
	const fieldInputId = inject(inputIdInjectionKey, undefined);
	if (fieldInputId) fieldInputId.value = sourceId;
	provide(inputIdInjectionKey, undefined as unknown as Ref<string | undefined>);

	// --- Language names and rows ---

	const displayNames = computed(() => new Intl.DisplayNames([localeCode.value], { type: "language" }));

	// Some locales name languages in lower case ("inglese"): a list label starts with a capital
	function nameOf(code: string): string {
		try {
			const name = displayNames.value.of(code) ?? code;
			return name.charAt(0).toLocaleUpperCase(localeCode.value) + name.slice(1);
		} catch {
			// Not a valid language tag: show it as it is
			return code;
		}
	}

	function roleOf(code: string): TranslatableTextLanguage["role"] {
		if (code === language.value) return "primary";
		if (requiredLanguages?.includes(code)) return "required";
		return undefined;
	}

	const rows = computed<TranslatableTextLanguage[]>(() => [language.value, ...translations.value].map((code) => ({
		code,
		name: nameOf(code),
		icon: languageFlagIcon(code),
		role: roleOf(code),
		active: active.value.includes(code),
		stale: stale.value.includes(code),
		pending: pending.value.includes(code),
		emptyRequired: emptyRequired.value.includes(code),
		tooLong: tooLong.value.includes(code)
	})));

	const manageOptions = computed(() => [...new Set([language.value, ...(requiredLanguages ?? []), ...availableLanguages])]
		.map((code) => ({ code, name: nameOf(code), icon: languageFlagIcon(code), role: roleOf(code) })));

	// --- Selection ---

	const selected = shallowRef(language.value);
	// A language Manage removed cannot stay selected: the written one takes its place
	const current = computed(() => (rows.value.some((row) => row.code === selected.value) ? selected.value : language.value));
	const invalidTranslation = computed(() => emptyRequired.value.includes(current.value) || tooLong.value.includes(current.value));
	const showsSource = computed(() => current.value === language.value);

	const inactiveHint = computed(() => {
		const row = rows.value.find((candidate) => candidate.code === current.value);
		if (!row || row.active) return "";
		// Guests of a switched-off language read the written one
		return t("sTranslatableText.inactiveHint", { language: nameOf(language.value) });
	});

	// --- Switching a language on ---

	async function offerUpdate() {
		const update = await confirm({
			title: t("sTranslatableText.staleTitle"),
			message: t("sTranslatableText.staleMessage", { language: nameOf(language.value) }),
			headerIcon: "ph:warning",
			...confirmOptions,
			confirmProps: { label: t("sTranslatableText.update"), icon: "ph:magic-wand", ...confirmOptions?.confirmProps }
		});
		if (update) await updateOutdated();
	}

	function onToggle(code: string, on: boolean) {
		setActive([code], on);
		if (!on) return;
		// Switching a language on shows what guests will read in it
		selected.value = code;
		if (outdated.value.includes(code) && !pending.value.includes(code)) offerUpdate();
	}

	// --- Clearing every language ---

	// Emptying the source by hand leaves its translations published: this is the way to empty them all
	async function offerClearAll() {
		const cleared = await confirm({
			title: t("sTranslatableText.clearAllTitle"),
			message: t("sTranslatableText.clearAllMessage"),
			destructive: true,
			...clearConfirm,
			confirmProps: { label: t("sTranslatableText.clearAllConfirm"), ...clearConfirm?.confirmProps }
		});
		if (cleared) clearAll();
	}

	const manageOpen = shallowRef(false);

	// A language checked in Manage starts active, also one this text had switched off before it was removed
	function onManage(next: string[]) {
		const added = next.filter((code) => !languages.value.includes(code));
		languages.value = next;
		if (added.some((code) => value.value.inactive?.includes(code))) setActive(added, true);
	}

	// --- Failures ---

	const failures = computed(() => [
		{
			key: "translations",
			show: !!failed.value.length,
			description: t("sTranslatableText.failed", { languages: failed.value.map(nameOf).join(", ") }),
			retry
		},
		{ key: "refine", show: refineFailed.value, description: t("sTranslatableText.refineFailed"), retry: refineSource }
	].filter((failure) => failure.show));

	defineExpose({ pending, failed, emptyRequired, outdated, tooLong, blocked, retry, updateOutdated });
</script>
