<template>
	<USelect
		v-if="!collapsed"
		v-model="selectedProduct"
		:items="selectItems"
		:ui="{ label: 'font-medium leading-4 tracking-[0.2px]' }"
		value-key="value"
		data-id="navigation-products-select"
		data-testid="navigation-products-select"
	>
		<template #leading>
			<UIcon :name="leadingIcon" class="size-4 text-gray-600" />
		</template>

		<template #default>
			<SProductLogo v-if="selectedProductItem?.product" :product="selectedProductItem.product" class="text-sm" />
			<span v-else>{{ selectedProductItem?.label }}</span>
		</template>

		<template #item-label="{ item }">
			<SProductLogo v-if="item && 'product' in item && item.product" :product="item.product" class="text-sm" />
			<span v-else-if="item && 'label' in item">{{ item.label }}</span>
		</template>
	</USelect>

	<UDropdownMenu
		v-else
		:items="dropdownItems"
		:ui="{ label: 'text-xs font-medium leading-4 tracking-[0.2px]' }"
		:content="{
			align: 'start',
			side: 'right',
		}"
	>
		<UButton
			:icon="leadingIcon"
			color="neutral"
			variant="outline"
			square
		/>

		<template #item-label="{ item }">
			<SProductLogo v-if="item && 'product' in item && item.product" :product="item.product" class="text-sm" />
			<span v-else-if="item && 'label' in item">{{ item.label }}</span>
		</template>
	</UDropdownMenu>
</template>

<script setup lang="ts">
	import type { DropdownMenuItem, SelectItem } from "@nuxt/ui";
	import type { SuiteProduct, SuiteProductKey } from "../../types/suite";
	import { useLocale } from "@nuxt/ui/composables";
	import { computed } from "vue";
	import { ADMIN_ITEM, PRODUCTS } from "../../types/suite";

	type ProductSelectItem = SelectItem & {
		value?: SuiteProduct
		product?: SuiteProductKey
		icon?: string
	};

	type ProductDropdownItem = DropdownMenuItem & {
		product?: SuiteProductKey
		icon?: string
	};

	const props = withDefaults(defineProps<{
		products: SuiteProduct[]
		collapsed?: boolean
		showAdmin?: boolean
	}>(), {
		showAdmin: true
	});

	const selectedProduct = defineModel<SuiteProduct>();
	const { t } = useLocale();

	const leadingIcon = computed(() => {
		return selectedProduct.value === ADMIN_ITEM.value
			? ADMIN_ITEM.icon
			: "ph:squares-four-bold";
	});

	const adminLabel = computed(() => t("sNavigationProducts.administration"));

	const selectItems = computed<ProductSelectItem[]>(() => {
		const purchased: ProductSelectItem[] = [];
		const available: ProductSelectItem[] = [];

		for (const product of PRODUCTS) {
			const row: ProductSelectItem = {
				label: product.label,
				value: product.value,
				type: "item",
				product: product.value
			};
			if (props.products.includes(product.value)) {
				purchased.push(row);
			} else {
				available.push(row);
			}
		}

		if (available.length > 0) {
			available.unshift({
				type: "label",
				label: t("sNavigationProducts.otherSmartProducts")
			});
			available.unshift({
				type: "separator"
			});
		}

		if (!props.showAdmin) {
			return [...purchased, ...available];
		}

		const adminSection: ProductSelectItem[] = [
			{ type: "separator" },
			{
				label: adminLabel.value,
				value: ADMIN_ITEM.value,
				type: "item",
				icon: ADMIN_ITEM.icon
			}
		];

		return [...purchased, ...available, ...adminSection];
	});

	const dropdownItems = computed<ProductDropdownItem[]>(() => {
		const purchased: ProductDropdownItem[] = [];
		const available: ProductDropdownItem[] = [];

		for (const product of PRODUCTS) {
			const row: ProductDropdownItem = {
				label: product.label,
				product: product.value,
				onSelect: () => {
					selectedProduct.value = product.value;
				}
			};
			if (props.products.includes(product.value)) {
				purchased.push(row);
			} else {
				available.push(row);
			}
		}

		if (available.length > 0) {
			available.unshift({
				type: "label",
				label: t("sNavigationProducts.otherSmartProducts")
			});
			available.unshift({
				type: "separator"
			});
		}

		if (!props.showAdmin) {
			return [...purchased, ...available];
		}

		const adminSection: ProductDropdownItem[] = [
			{ type: "separator" },
			{
				label: adminLabel.value,
				icon: ADMIN_ITEM.icon,
				onSelect: () => {
					selectedProduct.value = ADMIN_ITEM.value;
				}
			}
		];

		return [...purchased, ...available, ...adminSection];
	});

	const selectedProductItem = computed(() => {
		if (selectedProduct.value === ADMIN_ITEM.value) {
			return {
				label: adminLabel.value,
				value: ADMIN_ITEM.value,
				icon: ADMIN_ITEM.icon
			};
		}
		const row = PRODUCTS.find((p) => p.value === selectedProduct.value);
		if (!row) {
			return undefined;
		}
		return {
			label: row.label,
			value: row.value,
			product: row.value
		};
	});
</script>
