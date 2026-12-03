<template>
	<ShowcasePage
		title="Phone Input"
		description="The SPhoneInput component provides a phone number input with country code selector, dial code prefix, and automatic mask formatting."
	>
		<PropsTable :props="propsData" />

		<!-- Basic Usage -->
		<section id="basic" class="space-y-4">
			<ProseH3>Basic Usage</ProseH3>
			<p class="text-muted">
				Default phone input with US country code pre-selected. Click the flag to search and select a different country.
			</p>

			<div class="flex items-center gap-2">
				<USelect
					v-model="locale"
					:items="['en', 'it', 'de', 'es']"
					value-key="value"
					class="w-48"
				/>
				<UFieldGroup>
					<USelect
						v-model="phone"

						:items="['+393546755432', '3467564565', '+3412345678']"
					/>
					<UButton @click="phone = ''">
						Clear
					</UButton>
				</UFieldGroup>
			</div>

			<div class="w-full">
				<SPhoneInput v-model="phone" class="w-full" :locale="locale" />
			</div>
			{{ validationResult }}
		</section>

		<!-- Stored values -->
		<section id="stored-values" class="space-y-4">
			<ProseH3>Stored values and dial code</ProseH3>
			<p class="text-muted">
				An entity in Italy (<code>country-code="IT"</code>) with numbers saved in older formats. Opening the form writes nothing: each value
				stays as stored until the number is typed or the country is picked. With <code>:dial-code="false"</code> an Italian number is written
				local, and one of another country keeps its dial code.
			</p>

			<div class="grid gap-4 md:grid-cols-2">
				<div
					v-for="row in storedRows"
					:key="row.key"
					class="space-y-2 rounded-lg border border-default p-3"
					:data-testid="`phone-stored-${row.key}`"
				>
					<p class="text-sm font-medium">
						{{ row.label }}
					</p>
					<SPhoneInput
						v-model="row.value"
						v-model:country-code="row.country"
						:dial-code="row.dialCode"
						class="w-full"
						locale="it"
					/>
					<p class="text-xs text-muted">
						Stored: <code>{{ row.stored }}</code> · v-model: <code data-testid="phone-stored-value">{{ row.value }}</code> ·
						country: <code>{{ row.country }}</code> · <span data-testid="phone-stored-dirty">{{ row.value === row.stored ? "unchanged" : "changed" }}</span>
					</p>
				</div>
			</div>
		</section>
	</ShowcasePage>
</template>

<script lang="ts" setup>
	import type { PropDefinition } from "../Utility/PropsTable.vue";
	import ShowcasePage from "~/components/Utility/ShowcasePage.vue";

	import PropsTable from "../Utility/PropsTable.vue";

	const phone = ref("");
	const locale = ref("en");
	const { validationResult } = usePhoneValidation(phone);

	const storedRow = (key: string, label: string, stored: string, dialCode = true) => ({ key, label, stored, value: stored, country: "IT", dialCode });

	const storedRows = ref([
		storedRow("local-spaces", "Local, with spaces", "346 371 1538"),
		storedRow("dashes", "Prefix with a dash", "+39-3356896780"),
		storedRow("double-zero", "00 prefix", "00393319336512"),
		storedRow("several", "Several numbers in one field", "+393409886489-+393490532671-+393472232051"),
		storedRow("local-no-dial", "Local, dial code off", "0461 123456", false),
		storedRow("foreign-no-dial", "Foreign number, dial code off", "+44 20 7946 0958", false)
	]);

	const propsData: PropDefinition[] = [
		{ prop: "v-model", type: "string", description: "Phone number. Accepts prefixed (+393331234567) or plain digits. Emits full number with dial code when country is selected, plain digits otherwise.", default: "\"\"" },
		{ prop: "v-model:countryCode", type: "string", description: "Two-letter ISO country code. Auto-detected from prefixed input, or set manually.", default: "undefined" },
		{ prop: "locale", type: "string", description: "Locale for country name translation (e.g. \"en\", \"it\", \"de\", \"es\")", default: "\"en\"" },
		{ prop: "dialCode", type: "boolean", description: "Writes the dial code in the value. When false, a number of the country passed on mount is written local; one of another country keeps its dial code. The value is written only when the number is typed or the country picked.", default: "true" }
	];
</script>
