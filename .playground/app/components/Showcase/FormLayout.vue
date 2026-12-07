<template>
	<ShowcasePage
		title="Form Layout"
		description="SFormLayout is the body of tabbed editing slideovers: a fixed 250px section sidebar (hidden below lg) and a scrolling content column. Each column pads itself, so the slideover body must have no padding."
	>
		<PropsTable :props="propsData" />

		<section id="basic" class="space-y-4">
			<ProseH3>In a slideover</ProseH3>
			<p class="text-muted">
				The sidebar width does not depend on the slideover width. Set
				<code>body: 'p-0 sm:p-0'</code> on the slideover, or the default body padding frames the layout and the divider no longer reaches the edges.
			</p>
			<div class="flex gap-2">
				<USlideover
					title="Edit quote"
					description="Mario Rossi"
					:ui="{ content: 'sm:max-w-[1064px]', body: 'p-0 sm:p-0' }"
				>
					<UButton label="Open form" />
					<template #body>
						<SFormLayout :items="items">
							<div v-show="activeSection === 'general'" class="space-y-4">
								<SFormField label="Name" name="name">
									<UInput v-model="name" class="w-full" />
								</SFormField>
								<SFormField label="Notes" name="notes">
									<UTextarea class="w-full" :rows="4" />
								</SFormField>
							</div>
							<div v-show="activeSection === 'contact'" class="space-y-4">
								<SFormField label="Email" name="email">
									<UInput class="w-full" />
								</SFormField>
							</div>
							<div v-show="activeSection === 'proposals'">
								<p v-for="i in 40" :key="i" class="py-2 text-muted">
									Proposal row {{ i }} (scrolls inside the content column)
								</p>
							</div>
						</SFormLayout>
					</template>
				</USlideover>

				<USlideover
					title="Edit quote"
					description="Loading"
					:ui="{ content: 'sm:max-w-[1064px]', body: 'p-0 sm:p-0' }"
				>
					<UButton label="Open loading" variant="outline" />
					<template #body>
						<SFormLayout :items="items" loading />
					</template>
				</USlideover>
			</div>
		</section>
	</ShowcasePage>
</template>

<script setup lang="ts">
	import type { NavigationMenuItem } from "#ui/types";
	import type { PropDefinition } from "../Utility/PropsTable.vue";
	import ShowcasePage from "~/components/Utility/ShowcasePage.vue";
	import PropsTable from "../Utility/PropsTable.vue";

	const activeSection = ref("general");
	const name = ref("");

	const sections = [
		{ id: "general", label: "General information", icon: "ph:info" },
		{ id: "contact", label: "Contact details", icon: "ph:user" },
		{ id: "proposals", label: "Proposals, payment terms and cancellation policies for group reservations", icon: "ph:list-bullets", error: true }
	];

	const items = computed<NavigationMenuItem[]>(() => {
		return sections.map((section) => {
			return {
				label: section.label,
				icon: section.icon,
				trailingIcon: section.error ? "ph:warning-circle" : undefined,
				active: activeSection.value === section.id,
				onSelect: () => {
					activeSection.value = section.id;
				}
			};
		});
	});

	const propsData: PropDefinition[] = [
		{ prop: "items", type: "NavigationMenuItem[]", description: "Sidebar sections; each item carries its own `active` and `onSelect`. Long labels wrap left-aligned, up to 3 lines; a clamped label shows the full text in a tooltip. A `trailingIcon` renders red (error marker)." },
		{ prop: "loading", type: "boolean", description: "Shows a skeleton in the content column instead of the default slot.", default: "false" },
		{ prop: "navTestid", type: "string", description: "`data-testid` of the sidebar navigation menu." },
		{ prop: "tooltipContent", type: "TooltipProps[\"content\"]", description: "Preferred position of the tooltip on a clamped label (`side`, `align`, `sideOffset`, …); it still flips on collision.", default: "{ side: \"top\", align: \"center\" }" },
		{ prop: "ui", type: "{ root?, sidebar?, navigation?, content?, skeleton? }", description: "Class overrides (tailwind-merged)." }
	];
</script>
