<!-- eslint-disable vue/custom-event-name-casing -->
<template>
	<UModal
		v-bind="resolvedModalProps"
		@update:open="emit('update:open', $event)"
		@after:leave="emit('after:leave')"
		@after:enter="emit('after:enter')"
		@close:prevent="emit('close:prevent')"
	>
		<!-- Forward all user-provided slots except title/body/footer (handled below) -->
		<template v-for="(_, name) in otherSlots" :key="name" #[name]="slotData">
			<slot :name="name" v-bind="slotData as any" />
		</template>

		<template #title>
			<slot name="title">
				<div class="flex items-center gap-2">
					<UIcon :name="resolvedHeaderIcon" :class="destructive ? 'text-error' : ''" />
					<span class="text-lg font-medium">
						{{ resolvedModalProps.title }}
					</span>
				</div>
			</slot>
		</template>

		<!-- Body: user override or default message -->
		<template #body="{ close: closeFn }">
			<slot name="body" :close="closeFn">
				<div class="">
					<p class="my-0 text-muted" v-html="resolvedMessage" />
				</div>
			</slot>
			<UAlert
				v-if="actionFailed"
				role="alert"
				color="error"
				variant="subtle"
				icon="ph:warning-circle"
				:description="errorMessage || t('sConfirmModal.actionFailed')"
				class="mt-3"
				data-slot="error"
			/>
		</template>

		<!-- Footer: user override or default cancel/confirm buttons -->
		<template #footer="{ close: closeFn }">
			<slot name="footer" :close="closeFn">
				<UButton
					v-bind="resolvedCancelAttrs"
					@click="emit('close', false)"
				/>
				<UButton
					v-bind="resolvedConfirmAttrs"
					@click="handleConfirm"
				/>
			</slot>
		</template>
	</UModal>
</template>

<script setup lang="ts">
	import type { ButtonProps, ModalEmits, ModalSlots } from "@nuxt/ui";
	import type { SConfirmModalProps } from "./types";
	import { useLocale } from "@nuxt/ui/composables";

	const props = withDefaults(defineProps<SConfirmModalProps>(), {
		loading: false,
		destructive: false
	});

	const emit = defineEmits<ModalEmits & { close: [value: boolean] }>();

	const slots = defineSlots<ModalSlots>();

	const { t } = useLocale();

	const defaultModalProps: SConfirmModalProps["modalProps"] = {
		dismissible: false,
		closeIcon: "ph:x",
		ui: {
			footer: "justify-end"
		}
	};

	// The action under way: the buttons wait and the modal cannot be closed until it answers
	const running = ref(false);
	const actionFailed = ref(false);

	const resolvedModalProps = computed(() => {
		return {
			...defaultModalProps,
			...props.modalProps,
			...(running.value ? { dismissible: false, close: false } : {})
		};
	});

	const otherSlots = computed(() => {
		const { title: _title, body: _b, footer: _f, ...rest } = slots;
		return rest;
	});

	function stripOnClick(btnProps?: ButtonProps): Omit<ButtonProps, "onClick"> {
		if (!btnProps) return {};
		const { onClick, ...rest } = btnProps;
		if (onClick && import.meta.dev) {
			console.warn("[SConfirmModal] onClick in confirmProps/cancelProps is ignored. Use the action prop or #footer slot instead.");
		}
		return rest;
	}

	const resolvedMessage = computed(() => {
		return props.message || t("sConfirmModal.message");
	});

	const resolvedConfirmAttrs = computed(() => {
		const defaults: Partial<ButtonProps> = {
			label: t("sConfirmModal.confirm"),
			variant: "solid",
			color: props.destructive ? "error" : "primary"
		};

		return {
			...defaults,
			...stripOnClick(props.confirmProps),
			loading: props.loading || running.value || (props.confirmProps?.loading ?? false)
		};
	});

	const resolvedCancelAttrs = computed(() => {
		const defaults: Partial<ButtonProps> = {
			label: t("sConfirmModal.cancel"),
			color: "neutral" as const,
			variant: "outline" as const
		};

		return {
			...defaults,
			...stripOnClick(props.cancelProps),
			disabled: props.loading || running.value || (props.cancelProps?.disabled ?? false)
		};
	});

	async function handleConfirm() {
		if (!props.action) {
			emit("close", true);
			return;
		}

		// A failed action is not a confirmation: the modal stays open with the error, to try again or cancel, and the error
		// still reaches the app's error handler (and Sentry), as it did through UButton's click
		running.value = true;
		actionFailed.value = false;
		try {
			await props.action();
			emit("close", true);
		} catch (error) {
			actionFailed.value = true;
			throw error;
		} finally {
			running.value = false;
		}
	}

	const resolvedHeaderIcon = computed(() => {
		return props.headerIcon ?? (props.destructive ? "ph:warning-octagon-bold" : "ph:info-bold");
	});
</script>
