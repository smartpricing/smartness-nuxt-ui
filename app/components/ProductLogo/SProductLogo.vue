<template>
	<span class="font-bold">
		<span :class="props.inverted ? 'text-inverted' : 'text-primary-950'">Smart</span>
		<span :class="props.inverted ? 'text-secondary-500' : 'text-secondary-700'">{{ productPart }}</span>
	</span>
</template>

<script setup lang="ts">
	import type { SuiteProductKey } from "../../types/suite";
	import { computed } from "vue";
	import { PRODUCTS } from "../../types/suite";

	const props = withDefaults(defineProps<{
		product: SuiteProductKey
		inverted?: boolean
	}>(), {
		inverted: false
	});

	const productPart = computed(() => PRODUCTS.find((p) => p.value === props.product)!.label.slice("Smart".length).toLowerCase());
</script>
