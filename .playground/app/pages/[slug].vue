<template>
	<div class="space-y-6">
		<!-- Dynamic Component -->
		<component
			:is="showcaseComponent"
			v-if="showcaseComponent"
		/>

		<!-- 404 State -->
		<div
			v-else
			class="flex flex-col items-center justify-center py-20"
		>
			<UIcon
				name="i-heroicons-exclamation-triangle"
				class="size-16 text-warning mb-4"
			/>
			<h2 class="text-xl font-semibold mb-2">
				Component Not Found
			</h2>
			<p class="text-muted mb-4">
				The showcase "{{ slug }}" does not exist.
			</p>
			<NuxtLink to="/">
				<UButton
					icon="i-heroicons-arrow-left"
					variant="outline"
				>
					Back to Overview
				</UButton>
			</NuxtLink>
		</div>
	</div>
</template>

<script setup lang="ts">
	import type { RouteParams } from "vue-router";
	import { upperFirst } from "scule";

	const route = useRoute();
	const slug = computed(() => (route.params as RouteParams<"slug">).slug as string);

	// Capitalize first letter to match component naming convention
	const componentTitle = computed(() => upperFirst(slug.value));

	// Map of available showcase components
	const showcaseComponents: Record<string, ReturnType<typeof defineAsyncComponent>> = {
		accordion: defineAsyncComponent(() => import("../components/Showcase/Accordion.vue")),
		"actions-group": defineAsyncComponent(() => import("../components/Showcase/ActionsGroup.vue")),
		alerts: defineAsyncComponent(() => import("../components/Showcase/Alerts.vue")),
		auth: defineAsyncComponent(() => import("../components/Showcase/Auth.vue")),
		badges: defineAsyncComponent(() => import("../components/Showcase/Badges.vue")),
		colors: defineAsyncComponent(() => import("../components/Showcase/Colors.vue")),
		buttons: defineAsyncComponent(() => import("../components/Showcase/Buttons.vue")),
		collapsible: defineAsyncComponent(() => import("../components/Showcase/Collapsible.vue")),
		"confirm-modal": defineAsyncComponent(() => import("../components/Showcase/ConfirmModal.vue")),
		"exit-confirmation": defineAsyncComponent(() => import("../components/Showcase/ExitConfirmation.vue")),
		"data-calendar": defineAsyncComponent(() => import("../components/Showcase/DataCalendar.vue")),
		"date-picker": defineAsyncComponent(() => import("../components/Showcase/DatePicker.vue")),
		"date-picker-old": defineAsyncComponent(() => import("../components/Showcase/DatePickerOld.vue")),
		"time-picker": defineAsyncComponent(() => import("../components/Showcase/TimePicker.vue")),
		charts: defineAsyncComponent(() => import("../components/Showcase/Charts.vue")),
		dataviz: defineAsyncComponent(() => import("../components/Showcase/Dataviz.vue")),
		"form-layout": defineAsyncComponent(() => import("../components/Showcase/FormLayout.vue")),
		header: defineAsyncComponent(() => import("../components/Showcase/Header.vue")),
		map: defineAsyncComponent(() => import("../components/Showcase/Map.vue")),
		modal: defineAsyncComponent(() => import("../components/Showcase/Modal.vue")),
		"more-actions": defineAsyncComponent(() => import("../components/Showcase/MoreActions.vue")),
		"multi-select": defineAsyncComponent(() => import("../components/Showcase/MultiSelect.vue")),
		navigation: defineAsyncComponent(() => import("../components/Showcase/Navigation.vue")),
		"navigation-menu": defineAsyncComponent(() => import("../components/Showcase/NavigationMenu.vue")),
		"phone-input": defineAsyncComponent(() => import("../components/Showcase/PhoneInput.vue")),
		select: defineAsyncComponent(() => import("../components/Showcase/Select.vue")),
		"select-menu": defineAsyncComponent(() => import("../components/Showcase/SelectMenu.vue")),
		selectors: defineAsyncComponent(() => import("../components/Showcase/Selectors.vue")),
		scrollbar: defineAsyncComponent(() => import("../components/Showcase/Scrollbar.vue")),
		skeleton: defineAsyncComponent(() => import("../components/Showcase/Skeleton.vue")),
		slider: defineAsyncComponent(() => import("../components/Showcase/Slider.vue")),
		"slider-old": defineAsyncComponent(() => import("../components/Showcase/SliderOld.vue")),
		slideover: defineAsyncComponent(() => import("../components/Showcase/Slideover.vue")),
		stepper: defineAsyncComponent(() => import("../components/Showcase/Stepper.vue")),
		tables: defineAsyncComponent(() => import("../components/Showcase/Tables.vue")),
		tabs: defineAsyncComponent(() => import("../components/Showcase/Tabs.vue")),
		"top-bar": defineAsyncComponent(() => import("../components/Showcase/TopBar.vue")),
		"translatable-text": defineAsyncComponent(() => import("../components/Showcase/TranslatableText.vue")),
		"truncated-text": defineAsyncComponent(() => import("../components/Showcase/TruncatedText.vue")),
		typography: defineAsyncComponent(() => import("../components/Showcase/Typography.vue")),
		"upsell-card": defineAsyncComponent(() => import("../components/Showcase/UpsellCard.vue"))
	};

	// Get the component for the current slug
	const showcaseComponent = computed(() => {
		return showcaseComponents[slug.value.toLowerCase()] ?? null;
	});

	// Set page title
	useHead({
		title: () => `${componentTitle.value} - Smartness UI`
	});
</script>
