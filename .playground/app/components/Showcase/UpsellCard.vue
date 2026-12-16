<template>
	<ShowcasePage
		title="UpsellCard"
		description="Dark card that promotes another Smartness product: product logo, title, features, CTA, learn more and dismiss."
	>
		<section id="product" class="space-y-4">
			<ProseH3>Product upsell</ProseH3>
			<p class="text-sm text-muted">
				<code>product</code> renders the logo and fills the features title ("With Smartpay you can:") and the CTA
				label ("Activate Smartpay"). Title and features are written per call site. <code>cta</code> and
				<code>learnMore</code> take <code>ButtonProps</code> (<code>to</code>, <code>onClick</code>, a custom
				<code>label</code>…) merged over the defaults; each button renders only when its prop is given.
			</p>

			<PropsTable :props="propsData" />

			<SUpsellCard
				:key="cardKey"
				product="pay"
				title="Charge virtual cards automatically with Smartpay"
				:features="[
					'Charge virtual cards automatically from the date set by the OTA',
					'Every payment recorded in the folio, with no data to retrieve',
				]"
				:cta="{ to: 'https://www.smartness.com', target: '_blank' }"
				:learn-more="{ onClick: () => toast.add({ title: 'Learn more' }) }"
				close
				@close="toast.add({ title: 'Dismissed until remount' })"
			/>
			<UButton
				label="Remount"
				color="neutral"
				variant="outline"
				size="sm"
				@click="cardKey++"
			/>
		</section>

		<section id="no-close" class="space-y-4">
			<ProseH3>Without dismiss</ProseH3>
			<p class="text-sm text-muted">
				<code>close</code> is <code>false</code> by default. Pass <code>true</code> or <code>ButtonProps</code> to
				show it: the card closes until it is mounted again and emits <code>close</code>.
			</p>

			<SUpsellCard
				product="pay"
				title="Looking for Stripe or Nexi? Card payments now go through Smartpay"
				:features="[
					'Charge deposits and balances automatically following the rate rules',
					'Send payment requests to guests automatically',
					'Every payment recorded in the booking folio',
				]"
				:cta="{}"
				:learn-more="{}"
			/>
		</section>

		<section id="products" class="space-y-4">
			<ProseH3>Every product</ProseH3>
			<SUpsellCard
				v-for="product in PRODUCTS"
				:key="product.value"
				:product="product.value"
				:title="`Bring ${product.label} to your property`"
				:features="['First benefit', 'Second benefit']"
				:cta="{}"
			/>
		</section>

		<section id="generic" class="space-y-4">
			<ProseH3>Generic card and slots</ProseH3>
			<p class="text-sm text-muted">
				Without <code>product</code> there is no logo and no default label: fill <code>#logo</code>,
				<code>#title</code>, <code>#description</code>, <code>#features-title</code> (or the
				<code>featuresTitle</code> prop), <code>#features</code>, the default slot,
				<code>#cta</code> and <code>#learn-more</code> as needed.
			</p>

			<SUpsellCard
				title="Unlock the full suite"
				description="Every Smartness product, one account."
				:features="['One login for every product', 'One invoice']"
				:cta="{ label: 'Talk to sales', icon: 'ph:chat-circle' }"
			>
				<template #logo>
					<UBadge color="lemon" variant="solid" label="New" class="self-start" />
				</template>
				<template #features-title>
					<p class="paragraph-sm-bold text-lemon">
						With the suite:
					</p>
				</template>
			</SUpsellCard>
		</section>

		<section id="product-logo" class="space-y-4">
			<ProseH3>SProductLogo</ProseH3>
			<p class="text-sm text-muted">
				The two-tone product wordmark. Size comes from the caller's text classes; <code>inverted</code> is for dark
				surfaces.
			</p>
			<div class="flex flex-wrap items-center gap-6">
				<SProductLogo
					v-for="product in PRODUCTS"
					:key="product.value"
					:product="product.value"
					class="text-xl"
				/>
			</div>
			<div class="flex flex-wrap items-center gap-6 rounded-lg bg-primary p-4">
				<SProductLogo
					v-for="product in PRODUCTS"
					:key="product.value"
					:product="product.value"
					inverted
					class="text-xl"
				/>
			</div>
		</section>
	</ShowcasePage>
</template>

<script lang="ts" setup>
	import type { PropDefinition } from "../Utility/PropsTable.vue";
	import ShowcasePage from "~/components/Utility/ShowcasePage.vue";
	import PropsTable from "../Utility/PropsTable.vue";

	const toast = useToast();
	const cardKey = ref(0);

	const propsData: PropDefinition[] = [
		{ prop: "product", type: "SuiteProductKey", description: "Shows the logo and fills the features title and CTA label with the product name." },
		{ prop: "title", type: "string", description: "Card title. Slot #title." },
		{ prop: "description", type: "string", description: "Text under the title. Slot #description." },
		{ prop: "featuresTitle", type: "string", description: "Heading of the features list. Slot #features-title.", default: "\"With {product} you can:\" when product is set" },
		{ prop: "features", type: "string[]", description: "Bullet points with lemon checks. Slot #features." },
		{ prop: "cta", type: "ButtonProps", description: "Bottom lemon button, merged over the defaults. Slot #cta.", default: "label \"Activate {product}\", icon ph:arrow-square-out" },
		{ prop: "learnMore", type: "ButtonProps", description: "Top-right outline button. Slot #learn-more.", default: "label \"Learn more\", icon ph:rocket-launch" },
		{ prop: "close", type: "boolean | ButtonProps", description: "Dismiss button: closes the card until remount.", default: "false" },
		{ prop: "@close", type: "() => void", description: "Emitted when the card is dismissed." }
	];
</script>
