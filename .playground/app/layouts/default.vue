<template>
	<SNavigationShell :items="computedNavigationItems">
		<template #sidebar-header="{ collapsed }">
			<SNavigationProducts
				v-model="currentProduct"
				:products="['pricing', 'chat', 'connect']"
				:collapsed="collapsed"
			/>
		</template>

		<template #sidebar-footer="{ collapsed }">
			<USlideover title="Changelog" :ui="{ content: 'max-w-2xl' }">
				<UButton
					variant="link"
					color="neutral"
					size="xs"
					block
					class="font-mono text-dimmed"
					data-testid="playground-layer-version"
				>
					{{ collapsed ? layerVersion : `Layer v${layerVersion}` }}
				</UButton>

				<template #body>
					<MDC :value="changelog" />
				</template>
			</USlideover>
		</template>

		<SNavigationPage>
			<template #header>
				<SNavigationBarTop
					:user="{
						dropdown: {
							items: userDropdownItems,
						},
					}"
					@cta="notify('Vuoi comprare un quadro?')"
					@help-center="notify('Ti aiuteremo a comprare un quadro')"
					@make-a-wish="notify('So che il tuo unico desiderio è un quadro')"
				/>
				<SNavigationBarBreadcrumb :items="demoBreadcrumb" />
				<SNavigationBarHeader
					title="Calendar"
					back
					how-does-it-work
					:tabs="demoTabs"
					:active-tab="activeTab"
					@back="notify('Going back!')"
					@how-does-it-work="notify('How does it work')"
					@tab-change="navigateTab"
				>
					<template #actions>
						<UButton
							label="Secondary"
							color="secondary"
							variant="outline"
							icon="ph:placeholder"
							@click="() => {}"
						/>
						<UButton
							label="Primary"
							color="primary"
							icon="ph:placeholder"
							@click="() => {}"
						/>
					</template>
				</SNavigationBarHeader>
			</template>

			<UContainer class="bg-white py-8">
				<slot />
			</UContainer>
		</SNavigationPage>
	</SNavigationShell>
</template>

<script setup lang="ts">
	import type { BreadcrumbItem, DropdownMenuItem, NavigationMenuItem, TabsItem } from "@nuxt/ui";
	import type { SuiteProduct } from "../../../app/types/suite";
	import { useSections } from "~/composables/useSections";
	import changelogSource from "../../../CHANGELOG.md?raw";

	const { layerVersion } = useRuntimeConfig().public;
	// The slideover title already says "Changelog"
	const changelog = changelogSource.replace(/^# Changelog\s*/, "");

	const currentProduct = ref<SuiteProduct>("pms");

	const userDropdownItems: DropdownMenuItem[][] = [
		[
			{ label: "Profile", icon: "ph:user-bold" },
			{ label: "Settings", icon: "ph:gear-bold" }
		],
		[
			{ label: "Logout", icon: "ph:sign-out-bold" }
		]
	];
	const activeTab = ref<string | number>("tab1");

	const demoBreadcrumb: BreadcrumbItem[] = [
		{ label: "Home", to: "/" },
		{ label: "Calendar" }
	];

	// A `data-testid` on a tab item lands on the label inside its trigger —
	// value-suffixed, per the Test ids guideline.
	const demoTabs: TabsItem[] = [
		{ label: "Tab1", value: "tab1", "data-testid": "playground-header-tab-tab1" },
		{ label: "Tab2", value: "tab2", "data-testid": "playground-header-tab-tab2" },
		{ label: "Tab3", value: "tab3", "data-testid": "playground-header-tab-tab3" }
	];

	function navigateTab(value: string | number) {
		activeTab.value = value;
	}

	const route = useRoute();
	const router = useRouter();
	const { sections } = useSections();

	watch(
		() => route.hash,
		(hash) => {
			if (hash) {
				nextTick(() => {
					const id = hash.slice(1);
					const element = document.getElementById(id);
					if (element) {
						element.scrollIntoView({ behavior: "smooth" });
					}
				});
			}
		},
		{ immediate: true }
	);

	router.afterEach((to, from) => {
		if (to.path === from.path && to.hash && to.hash !== from.hash) {
			nextTick(() => {
				const id = to.hash.slice(1);
				const element = document.getElementById(id);
				if (element) {
					element.scrollIntoView({ behavior: "smooth" });
				}
			});
		}
	});

	const baseNavigationItems: NavigationMenuItem[][] = [
		[
			{
				label: "Overview",
				icon: "i-heroicons-home",
				to: "/"
			},
			{
				label: "Accordion",
				icon: "ph:rows-plus-bottom",
				to: "/accordion"
			},
			{
				label: "Actions Group",
				icon: "ph:dots-three-vertical-bold",
				to: "/actions-group"
			},
			{
				label: "Alerts",
				icon: "i-heroicons-bell-alert",
				to: "/alerts"
			},
			{
				label: "Badges",
				icon: "ph:tag-bold",
				to: "/badges"
			},
			{
				label: "Colors",
				icon: "ph:palette",
				to: "/colors"
			},
			{
				label: "Buttons",
				icon: "i-heroicons-cursor-arrow-rays",
				to: "/buttons"
			},
			{
				label: "Collapsible",
				icon: "ph:arrows-in-line-vertical",
				to: "/collapsible"
			},
			{
				label: "Confirm Modal",
				icon: "ph:warning-circle",
				to: "/confirm-modal"
			},
			{
				label: "DataCalendar",
				icon: "ph:calendar",
				to: "/data-calendar"
			},
			{
				label: "DatePicker",
				icon: "ph:calendar-blank",
				to: "/date-picker"
			},
			{
				label: "DatePicker (old)",
				icon: "ph:calendar-x",
				to: "/date-picker-old"
			},
			{
				label: "TimePicker",
				icon: "ph:clock",
				to: "/time-picker"
			},
			{
				label: "Charts",
				icon: "ph:chart-line",
				to: "/charts"
			},
			{
				label: "Dataviz",
				icon: "i-heroicons-chart-bar",
				to: "/dataviz"
			},
			{
				label: "Form Layout",
				icon: "ph:sidebar-simple",
				to: "/form-layout"
			},
			{
				label: "Header",
				icon: "i-heroicons-bars-3",
				to: "/header"
			},
			{
				label: "Modal",
				icon: "i-heroicons-window",
				to: "/modal"
			},
			{
				label: "Map",
				icon: "ph:map-pin",
				to: "/map"
			},
			{
				label: "More Actions",
				icon: "ph:dots-three-vertical-bold",
				to: "/more-actions"
			},
			{
				label: "MultiSelect",
				icon: "ph:tree-structure",
				to: "/multi-select"
			},
			{
				label: "Navigation",
				icon: "i-heroicons-squares-2x2",
				to: "/navigation"
			},
			{
				label: "NavigationMenu",
				icon: "ph:list-dashes",
				to: "/navigation-menu"
			},
			{
				label: "Phone Input",
				icon: "ph:phone",
				to: "/phone-input"
			},
			{
				label: "Select",
				icon: "i-heroicons-chevron-up-down",
				to: "/select"
			},
			{
				label: "SelectMenu",
				icon: "ph:magnifying-glass",
				to: "/select-menu"
			},
			{
				label: "Selectors",
				icon: "ph:radio-button",
				to: "/selectors"
			},
			{
				label: "Scrollbar",
				icon: "ph:arrows-down-up",
				to: "/scrollbar"
			},
			{
				label: "Skeleton",
				icon: "ph:placeholder",
				to: "/skeleton"
			},
			{
				label: "Slider",
				icon: "ph:sliders-horizontal",
				to: "/slider"
			},
			{
				label: "Slider (old)",
				icon: "ph:sliders-horizontal",
				to: "/slider-old"
			},
			{
				label: "Slideover",
				icon: "i-heroicons-arrows-right-left",
				to: "/slideover"
			},
			{
				label: "Stepper",
				icon: "ph:list-numbers",
				to: "/stepper"
			},
			{
				label: "Tables",
				icon: "i-heroicons-table-cells",
				to: "/tables"
			},
			{
				label: "Tabs",
				icon: "i-heroicons-rectangle-group",
				to: "/tabs"
			},
			{
				label: "TopBar",
				icon: "ph:rows",
				to: "/top-bar"
			},
			{
				label: "TranslatableText",
				icon: "ph:translate",
				to: "/translatable-text"
			},
			{
				label: "TruncatedText",
				icon: "ph:text-t",
				to: "/truncated-text"
			},
			{
				label: "Typography",
				icon: "ph:text-aa",
				to: "/typography"
			},
			{
				label: "UpsellCard",
				icon: "ph:rocket-launch",
				to: "/upsell-card"
			}
		],
		[
			{
				label: "GitHub",
				icon: "i-simple-icons-github",
				to: "https://github.com/smartpricing/smartness-nuxt-ui/",
				trailingIcon: "ph:arrow-square-out",
				target: "_blank"
			}
		]
	];

	const computedNavigationItems = computed<NavigationMenuItem[][]>(() => {
		return baseNavigationItems.map((group) =>
			group.map((item) => {
				const isActive = item.to === route.path;

				if (isActive && sections.value.length > 0) {
					return {
						...item,
						defaultOpen: true,
						children: sections.value.map((section) => ({
							label: section.label,
							to: `${item.to}#${section.id}`
						}))
					};
				}

				return item;
			})
		);
	});

	const { add } = useToast();
	function notify(message: string) {
		add({
			title: "Action",
			description: message,
			color: "success"
		});
	}
</script>
