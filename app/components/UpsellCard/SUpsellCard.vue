<template>
	<div
		v-if="open"
		class="flex flex-col gap-4 rounded-lg bg-primary p-6 text-inverted"
		data-testid="upsell-card"
	>
		<div class="flex items-start gap-4">
			<div class="flex min-w-0 flex-1 flex-col gap-2">
				<slot name="logo">
					<SProductLogo
						v-if="props.product"
						:product="props.product"
						inverted
						class="text-xl leading-7"
					/>
				</slot>
				<slot name="title">
					<p v-if="props.title" class="heading-xs">
						{{ props.title }}
					</p>
				</slot>
				<slot name="description">
					<p v-if="props.description" class="paragraph-sm">
						{{ props.description }}
					</p>
				</slot>
			</div>

			<div v-if="learnMoreButton || $slots['learn-more'] || closeButton" class="flex shrink-0 items-center gap-2">
				<slot name="learn-more">
					<UButton
						v-if="learnMoreButton"
						v-bind="learnMoreButton"
						class="bg-transparent text-inverted ring-primary-500 hover:bg-primary-800 active:bg-primary-800"
					/>
				</slot>
				<UButton
					v-if="closeButton"
					v-bind="closeButton"
					class="text-inverted hover:bg-primary-800 active:bg-primary-800"
					@click="handleClose()"
				/>
			</div>
		</div>

		<slot name="features">
			<div v-if="props.features?.length" class="flex flex-col gap-1">
				<slot name="features-title">
					<p v-if="featuresTitle" class="paragraph-sm-bold">
						{{ featuresTitle }}
					</p>
				</slot>
				<ul class="flex flex-col gap-1">
					<li
						v-for="feature in props.features"
						:key="feature"
						class="flex items-start gap-2 paragraph-sm"
					>
						<UIcon name="ph:check" class="size-5 shrink-0 text-lemon" />
						<span>{{ feature }}</span>
					</li>
				</ul>
			</div>
		</slot>

		<slot />

		<div v-if="ctaButton || $slots.cta" class="flex">
			<slot name="cta">
				<UButton v-if="ctaButton" v-bind="ctaButton" />
			</slot>
		</div>
	</div>
</template>

<script setup lang="ts">
	import type { ButtonProps } from "@nuxt/ui";
	import type { SUpsellCardProps } from "./types";
	import { useLocale } from "@nuxt/ui/composables";
	import { computed, shallowRef } from "vue";
	import { PRODUCTS } from "../../types/suite";

	const props = withDefaults(defineProps<SUpsellCardProps>(), {
		close: false
	});

	const emit = defineEmits<{
		(e: "close"): void
	}>();

	defineSlots<{
		"logo"?: () => unknown
		"title"?: () => unknown
		"description"?: () => unknown
		"features"?: () => unknown
		"features-title"?: () => unknown
		"default"?: () => unknown
		"cta"?: () => unknown
		"learn-more"?: () => unknown
	}>();

	const { t } = useLocale();
	const appConfig = useAppConfig();

	const open = shallowRef(true);

	// "SmartPay" -> "Smartpay", the spelling used in running text
	const productName = computed(() => {
		if (!props.product) return undefined;
		const label = PRODUCTS.find((p) => p.value === props.product)!.label;
		return label.charAt(0) + label.slice(1).toLowerCase();
	});

	const featuresTitle = computed(() => props.featuresTitle
		?? (productName.value ? t("sUpsellCard.featuresTitle", { product: productName.value }) : undefined));

	const ctaButton = computed<ButtonProps | undefined>(() => props.cta && {
		label: productName.value ? t("sUpsellCard.activate", { product: productName.value }) : undefined,
		icon: "ph:arrow-square-out",
		color: "lemon",
		"data-testid": "upsell-card-cta-button",
		...props.cta
	});

	const learnMoreButton = computed<ButtonProps | undefined>(() => props.learnMore && {
		label: t("sUpsellCard.learnMore"),
		icon: "ph:rocket-launch",
		color: "neutral",
		variant: "outline",
		"data-testid": "upsell-card-learn-more-button",
		...props.learnMore
	});

	const closeButton = computed<ButtonProps | undefined>(() => props.close
		? {
			icon: appConfig.ui.icons.close,
			color: "neutral",
			variant: "ghost",
			"aria-label": t("sActions.close"),
			"data-testid": "upsell-card-close-button",
			...(typeof props.close === "object" ? props.close : {})
		}
		: undefined);

	const handleClose = () => {
		open.value = false;
		emit("close");
	};
</script>
