<template>
	<UFieldGroup>
		<USelectMenu
			v-bind="resolvedSelectMenuProps"
			:model-value="countryCode"
			:items="phoneCodes"
			value-key="code"
			:clear="false"
			:filter-fields="['name', 'code', 'dialCode']"
			@update:model-value="selectCountry($event)"
		>
			<UIcon :name="flagIcon" class="size-5 shrink-0" /> &nbsp;
			<span class="text-sm text-muted">
				{{ country?.dialCode || '' }}
			</span>

			<template #item-leading="{ item }">
				<UIcon :name="countryFlagIcon(item.code)" class="size-5 shrink-0" />
			</template>

			<template #item-label="{ item }">
				{{ item.name }} ({{ item.dialCode }})
			</template>
		</USelectMenu>

		<UInput
			ref="input"
			v-bind="resolvedInputProps"
			v-maska="maskOptions"
			:model-value="localPhone"
			@update:model-value="typePhone($event)"
		/>
	</UFieldGroup>
</template>

<script setup lang="ts">
	import type { InputProps, SelectMenuProps } from "@nuxt/ui";
	import { AsYouType } from "libphonenumber-js";
	import { vMaska } from "maska/vue";
	import { computed, ref, useTemplateRef, watch } from "vue";
	import { countryFlagIcon } from "../../utils/countryFlag";
	import codes from "./phone-codes.json" with { type: "json" };

	interface PhoneCodeItem {
		name: string | undefined
		code: string
		dialCode: string
		mask: string
	}

	// `mask` defaults to undefined on purpose: with `false` in its type, Vue would cast an absent prop to false
	const { locale = "en", selectMenuProps, inputProps, dialCode = true, mask: maskProp = undefined } = defineProps<{
		locale?: string
		selectMenuProps?: SelectMenuProps<PhoneCodeItem[]>
		inputProps?: InputProps
		/**
		 * Writes the dial code in the value (`+390461123456`). When false, a number of the country passed on mount is
		 * written local (`0461123456`); one of another country keeps its dial code.
		 */
		dialCode?: boolean
		/**
		 * Mask of the number field. Omitted: grouped as the number is written in its country (mobile, landline, any
		 * length; never cut). A string or a list of masks: used for every country. `false`: digits only, no grouping.
		 */
		mask?: string | string[] | false
	}>();

	const NON_DIGIT_RE = /\D/g;
	const DIGIT_RE = /\d/g;

	const modelValue = defineModel<string>({ default: "" });
	const countryCode = defineModel<string>("countryCode");

	// Dial codes sorted by digit-length descending for longest-match-first
	const sortedDialCodes = codes
		.map((c) => ({
			code: c.code,
			dialCode: c.dialCode,
			digits: c.dialCode.replace(NON_DIGIT_RE, "")
		}))
		.sort((a, b) => b.digits.length - a.digits.length);

	const displayNames = computed(() => new Intl.DisplayNames([locale], { type: "region" }));
	const phoneCodes = computed<PhoneCodeItem[]>(() => codes.map((c) => {
		return {
			...c,
			name: displayNames.value.of(c.code)
		};
	}));

	const country = computed(() => phoneCodes.value?.find((c) => c.code === countryCode.value));
	// One slot per digit, at least one so a letter typed in an empty field is refused
	const freeMask = (value: string) => "#".repeat(Math.max(1, value.replace(NON_DIGIT_RE, "").length));

	// maska asks for the mask at every keystroke: the digits are grouped as libphonenumber writes the international
	// number, dial code left out. "+1-876" (Jamaica) is written "+1 876". Unknown formats stay plain digits.
	const autoMask = (value: string) => {
		const digits = value.replace(NON_DIGIT_RE, "");
		const dial = (country.value?.dialCode ?? "+1").replace("-", " ");
		const formatted = new AsYouType().input(`${dial}${digits}`);
		const local = formatted.startsWith(dial) ? formatted.slice(dial.length).trim() : digits;
		return local.replace(DIGIT_RE, "#") || "#";
	};

	const mask = computed(() => {
		if (maskProp === false) return freeMask;
		return maskProp || autoMask;
	});
	const placeholderMask = computed(() => {
		if (maskProp === false) return undefined;
		if (maskProp) return [maskProp].flat()[0];
		return country.value?.mask || "(###) ###-####";
	});
	// An options object: the directive reads a bare array as options, not as a list of masks
	const maskOptions = computed(() => ({ mask: mask.value }));
	const flagIcon = computed(() => countryFlagIcon(country.value?.code ?? "US"));

	const resolvedSelectMenuProps = computed<Omit<SelectMenuProps<PhoneCodeItem[]>, "modelValue" | "items" | "defaultValue">>(() => {
		const { ui, searchInput, content, clear, ...rest } = selectMenuProps ?? {} as SelectMenuProps<PhoneCodeItem[]>;
		return {
			searchInput: {
				icon: "ph:magnifying-glass",
				...(typeof searchInput === "object" ? searchInput : { searchInput })
			},
			content: { align: "start", ...content },
			ui: {
				base: "pe-8 w-auto",
				content: "w-48",
				placeholder: "hidden",
				trailingIcon: "size-4",
				...ui
			},
			...rest,
			filterFields: ["name", "code", "dialCode"]
		};
	});

	const resolvedInputProps = computed<Omit<InputProps, "modelValue" | "defaultValue">>(() => {
		const { ui, ...rest } = inputProps ?? {} as InputProps;
		return {
			placeholder: placeholderMask.value?.replaceAll("#", "_"),
			ui: { ...ui },
			...rest
		};
	});

	const input = useTemplateRef("input");
	// The consumer's own country, read before an incoming `+…` value moves the selection
	const homeCountry = countryCode.value;
	const localPhone = ref<string>("");
	// The last value written from here: it already matches what is shown, so it is not parsed again
	let written: string | undefined;

	// Parse incoming modelValue → set countryCode + localPhone (never writes modelValue back)
	watch(modelValue, (val) => {
		if (val === written) return;
		written = undefined;
		if (!val) {
			localPhone.value = "";
			return;
		}

		const digits = val.replace(NON_DIGIT_RE, "");
		if (val.startsWith("+")) {
			const match = sortedDialCodes.find((c) => digits.startsWith(c.digits));
			if (match) {
				countryCode.value = match.code;
				localPhone.value = digits.slice(match.digits.length);
				return;
			}
		}
		// No prefix or no match → local number only
		localPhone.value = digits;
	}, { immediate: true });

	// Only an edit writes modelValue: the stored value stays as it is until the user changes the number or the country
	// The country comes as an argument: a v-model:country-code bound by the parent updates only after it re-renders
	function writePhone(code: string | undefined) {
		const raw = localPhone.value.replace(NON_DIGIT_RE, "");
		const dial = codes.find((c) => c.code === code)?.dialCode || "";
		const prefix = !dialCode && code === homeCountry ? "" : dial;
		written = raw && prefix ? `${prefix}${raw}` : raw;
		modelValue.value = written;
	}

	// maska also reformats (and may cut) the number on mount, on external changes and when the mask follows another
	// country: only typing in the field counts, so the full number survives a country switched back and forth
	function typePhone(value: string | number | null | undefined) {
		if (!input.value?.inputRef || document.activeElement !== input.value.inputRef) return;
		localPhone.value = String(value ?? "");
		writePhone(countryCode.value);
	}

	function selectCountry(code: string) {
		countryCode.value = code;
		if (localPhone.value) writePhone(code);
	}
</script>
