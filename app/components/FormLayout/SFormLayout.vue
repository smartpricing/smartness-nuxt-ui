<template>
	<div data-slot="root" :class="ui.root({ class: [props.ui?.root, props.class] })">
		<div data-slot="sidebar" :class="ui.sidebar({ class: props.ui?.sidebar })">
			<SNavigationMenu
				:items="props.items"
				:ui="{ linkLabel: 'text-clip text-start min-w-0', linkTrailingIcon: 'text-error' }"
				:class="ui.navigation({ class: props.ui?.navigation })"
				:data-testid="props.navTestid"
			>
				<template #item-label="{ item }">
					<STruncatedText
						:text="item.label ?? ''"
						:lines="3"
						classes="wrap-anywhere"
						:tooltip-content="props.tooltipContent"
					/>
				</template>
			</SNavigationMenu>
		</div>

		<div data-slot="content" :class="ui.content({ class: props.ui?.content })">
			<div v-if="props.loading" data-slot="skeleton" :class="ui.skeleton({ class: props.ui?.skeleton })">
				<USkeleton class="h-8 w-1/3" />
				<USkeleton class="h-32 w-full" />
				<USkeleton class="h-32 w-full" />
			</div>
			<slot v-else />
		</div>
	</div>
</template>

<script setup lang="ts">
	import type { NavigationMenuItem, TooltipProps } from "#ui/types";
	import { tv } from "@nuxt/ui/utils/tv";

	const props = defineProps<{
		items: NavigationMenuItem[]
		loading?: boolean
		navTestid?: string
		tooltipContent?: TooltipProps["content"]
		class?: string
		ui?: Partial<Record<keyof typeof theme.slots, string>>
	}>();

	const theme = {
		slots: {
			root: "flex h-full",
			sidebar: "hidden lg:block w-62.5 shrink-0 overflow-y-auto border-r border-default",
			navigation: "p-4",
			content: "flex-1 min-w-0 overflow-y-auto p-4",
			skeleton: "space-y-6"
		}
	};

	const formLayout = tv(theme);
	const ui = formLayout();
</script>
