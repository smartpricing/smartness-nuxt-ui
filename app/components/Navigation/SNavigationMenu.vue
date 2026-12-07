<template>
	<div :class="isGrouped ? 'border-r border-default shrink-0' : undefined">
		<UNavigationMenu
			orientation="vertical"
			:items="items"
			:ui="mergedUi"
		>
			<template v-for="name in forwardedSlots" #[name]="slotProps">
				<slot :name="name" v-bind="slotProps ?? {}" />
			</template>
		</UNavigationMenu>
		<slot />
	</div>
</template>

<script lang="ts" setup>
	import type { NavigationMenuItem, NavigationMenuProps } from "#ui/types";

	const props = defineProps<{
		items: NavigationMenuItem[] | NavigationMenuItem[][]
		ui?: NavigationMenuProps["ui"]
	}>();

	const slots = useSlots();

	// Named slots go to UNavigationMenu (#item-label, #item-trailing, …); the default slot renders below the menu.
	const forwardedSlots = computed(() => Object.keys(slots).filter((name) => name !== "default"));

	const isGrouped = computed(() => Array.isArray(props.items[0]));

	const mergedUi = computed<NavigationMenuProps["ui"]>(() => {
		if (!isGrouped.value) {
			return props.ui;
		}
		return {
			...props.ui,
			separator: mergeSlot("hidden", props.ui?.separator),
			list: mergeSlot("last:ms-5 last:border-s last:border-default last:ps-1.5", props.ui?.list)
		};
	});
</script>
