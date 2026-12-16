<template>
	<div class="space-y-8">
		<!-- Hero Section -->
		<div class="space-y-4">
			<h1 class="text-4xl font-bold">
				Smartness UI Components
			</h1>
			<p class="text-lg text-muted max-w-2xl">
				A design system and component library built on top of Nuxt UI,
				tailored for the Smartness suite of products.
			</p>
		</div>

		<!-- Quick Links -->
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			<NuxtLink
				v-for="component in components"
				:key="component.slug"
				:to="`/${component.slug}`"
				class="group"
			>
				<UCard class="h-full transition-all hover:border-primary hover:shadow-lg">
					<div class="flex items-start gap-4">
						<div class="rounded-lg bg-primary/10 p-3 size-12">
							<UIcon
								:name="component.icon"
								class="size-6 text-primary"
							/>
						</div>
						<div class="flex-1">
							<h3 class="font-semibold group-hover:text-primary transition-colors">
								{{ component.name }}
							</h3>
							<p class="text-sm text-muted mt-1">
								{{ component.description }}
							</p>
						</div>
						<UIcon
							name="i-heroicons-arrow-right"
							class="size-5 text-muted opacity-0 group-hover:opacity-100 transition-opacity"
						/>
					</div>
				</UCard>
			</NuxtLink>
		</div>

		<!-- Getting Started -->
		<UCard>
			<template #header>
				<div class="flex items-center gap-3">
					<UIcon
						name="i-heroicons-rocket-launch"
						class="size-6 text-primary"
					/>
					<h2 class="text-xl font-semibold">
						Getting Started
					</h2>
				</div>
			</template>

			<div class="space-y-4">
				<p class="text-muted">
					Smartness UI extends Nuxt UI with custom components and styling for the Smartness product suite.
					Browse the components using the sidebar navigation.
				</p>

				<div class="flex flex-wrap gap-3">
					<UButton
						icon="i-simple-icons-github"
						color="neutral"
						variant="outline"
						to="https://github.com/smartpricing/smartness-nuxt-ui/"
						target="_blank"
					>
						View on GitHub
					</UButton>
					<UButton
						icon="i-heroicons-book-open"
						color="neutral"
						variant="outline"
						to="https://ui.nuxt.com"
						target="_blank"
					>
						Nuxt UI Docs
					</UButton>
				</div>
			</div>
		</UCard>
	</div>
</template>

<script setup lang="ts">
	// Component list for quick links
	const components = [
		{
			name: "Accordion",
			slug: "accordion",
			icon: "ph:rows-plus-bottom",
			description: "Stacked collapsible cards with elevated header and per-item selected state"
		},
		{
			name: "Actions Group",
			slug: "actions-group",
			icon: "ph:dots-three-vertical-bold",
			description: "Bulk-action toolbar with inline buttons + overflow dropdown and selected counter"
		},
		{
			name: "Alerts",
			slug: "alerts",
			icon: "i-heroicons-bell-alert",
			description: "Notification and alert components"
		},
		{
			name: "Auth",
			slug: "auth",
			icon: "ph:lock-key",
			description: "Full-page auth layout with animated chevron background and form card"
		},
		{
			name: "Colors",
			slug: "colors",
			icon: "ph:palette",
			description: "Complete design system color palette and CSS variables"
		},
		{
			name: "Badges",
			slug: "badges",
			icon: "ph:tag-bold",
			description: "Badge variants for status and categories"
		},
		{
			name: "Buttons",
			slug: "buttons",
			icon: "i-heroicons-cursor-arrow-rays",
			description: "Button variants and styles"
		},
		{
			name: "Collapsible",
			slug: "collapsible",
			icon: "ph:arrows-in-line-vertical",
			description: "Single disclosure card with elevated header, formerly SAccordion"
		},
		{
			name: "Confirm Modal",
			slug: "confirm-modal",
			icon: "ph:warning-circle",
			description: "Confirmation dialog with default and destructive styles"
		},
		{
			name: "DataCalendar",
			slug: "data-calendar",
			icon: "ph:calendar",
			description: "Calendar component with month/week views and drag-and-drop"
		},
		{
			name: "DatePicker",
			slug: "date-picker",
			icon: "ph:calendar-blank",
			description: "SDatePicker and SRangeDatePicker — typed date input with calendar popover and range presets"
		},
		{
			name: "DatePicker (old)",
			slug: "date-picker-old",
			icon: "ph:calendar-blank",
			description: "Deprecated VueDatePicker wrapper — kept during migration to SDatePicker"
		},
		{
			name: "TimePicker",
			slug: "time-picker",
			icon: "ph:clock",
			description: "Locale-aware time input with automatic 12/24h cycle"
		},
		{
			name: "Exit Confirmation",
			slug: "exit-confirmation",
			icon: "ph:door-open",
			description: "Block navigation and browser close when there are unsaved changes"
		},
		{
			name: "Charts",
			slug: "charts",
			icon: "ph:chart-line",
			description: "Native UChart (TanStack Charts) — line, area, bar and donut with the Smartness palette"
		},
		{
			name: "Dataviz",
			slug: "dataviz",
			icon: "i-heroicons-chart-bar",
			description: "Deprecated ECharts-based SDataviz — kept during migration to UChart"
		},
		{
			name: "Form Layout",
			slug: "form-layout",
			icon: "ph:sidebar-simple",
			description: "Slideover body with a fixed section sidebar and a scrolling content column"
		},
		{
			name: "Header",
			slug: "header",
			icon: "i-heroicons-bars-3",
			description: "Application header component"
		},
		{
			name: "Map",
			slug: "map",
			icon: "ph:map-pin",
			description: "Interactive maps with MapLibre GL JS"
		},
		{
			name: "Modal",
			slug: "modal",
			icon: "i-heroicons-window",
			description: "Modal dialog overlays"
		},
		{
			name: "Navigation",
			slug: "navigation",
			icon: "i-heroicons-squares-2x2",
			description: "Sidebar navigation shell"
		},
		{
			name: "NavigationMenu",
			slug: "navigation-menu",
			icon: "ph:list-dashes",
			description: "Fixed-width secondary sidebar for in-page section switching"
		},
		{
			name: "MultiSelect",
			slug: "multi-select",
			icon: "ph:tree-structure",
			description: "Hierarchical multi-selection with checkboxes and radio-group mode"
		},
		{
			name: "Phone Input",
			slug: "phone-input",
			icon: "ph:phone",
			description: "Phone number input with country code selector"
		},
		{
			name: "Select",
			slug: "select",
			icon: "i-heroicons-chevron-up-down",
			description: "Select and dropdown components"
		},
		{
			name: "SelectMenu",
			slug: "select-menu",
			icon: "ph:magnifying-glass",
			description: "Searchable select with create-item functionality"
		},
		{
			name: "Selectors",
			slug: "selectors",
			icon: "ph:radio-button",
			description: "Radio, checkbox and switch with list, card, table and chip variants"
		},
		{
			name: "Scrollbar",
			slug: "scrollbar",
			icon: "ph:arrows-down-up",
			description: "Optional CSS utilities for a consistent, Apple-style thin scrollbar across browsers"
		},
		{
			name: "Skeleton",
			slug: "skeleton",
			icon: "ph:placeholder",
			description: "Loading placeholders with Smartness shimmer animation"
		},
		{
			name: "Slider",
			slug: "slider",
			icon: "ph:sliders-horizontal",
			description: "SSliderField (form field + value inputs) and SSlider (bare track, for filters)"
		},
		{
			name: "Slider (old)",
			slug: "slider-old",
			icon: "ph:sliders-horizontal",
			description: "Deprecated slider — kept during migration to SSliderField"
		},
		{
			name: "Slideover",
			slug: "slideover",
			icon: "i-heroicons-arrows-right-left",
			description: "Slide-in panel overlays"
		},
		{
			name: "Stepper",
			slug: "stepper",
			icon: "ph:list-numbers",
			description: "Vertical step indicators for multi-step flows"
		},
		{
			name: "Tables",
			slug: "tables",
			icon: "i-heroicons-table-cells",
			description: "Table components"
		},
		{
			name: "Tabs",
			slug: "tabs",
			icon: "i-heroicons-rectangle-group",
			description: "Tabbed navigation component"
		},
		{
			name: "TopBar",
			slug: "top-bar",
			icon: "ph:rows",
			description: "Top navigation bar with CTA, settings, help, and user actions"
		},
		{
			name: "TranslatableText",
			slug: "translatable-text",
			icon: "ph:translate",
			description: "A text written once and translated with AI: language switches, stale warnings, Manage languages"
		},
		{
			name: "TruncatedText",
			slug: "truncated-text",
			icon: "ph:text-t",
			description: "Single or multi-line ellipsis truncation with tooltip on overflow"
		},
		{
			name: "Typography",
			slug: "typography",
			icon: "ph:text-aa",
			description: "Typography utilities and text styles"
		},
		{
			name: "UpsellCard",
			slug: "upsell-card",
			icon: "ph:rocket-launch",
			description: "Dark upsell card for the other Smartness products, with product logo, features, CTA and dismiss"
		}
	];

	useHead({
		title: "Smartness UI - Component Library"
	});
</script>
