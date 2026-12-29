import type { ComponentPublicInstance, Ref } from "vue";
import type { SDateInputBaseProps } from "./types";
import { useEventListener } from "@vueuse/core";
import { computed, shallowRef } from "vue";

/**
 * Open state and content props of a picker's popover, closed when a scroll moves
 * the field on the axis set by `closeOnScroll`. Scrolling inside the calendar never closes it.
 *
 *   const { open, content } = useCloseOnScroll(props, anchor, trigger);
 *   <UPopover v-model:open="open" :reference="anchor" :content="content" />
 */
export const useCloseOnScroll = (
	props: Pick<SDateInputBaseProps, "closeOnScroll" | "content">,
	anchor: Ref<HTMLElement | undefined>,
	trigger: Readonly<Ref<ComponentPublicInstance | null>>
) => {
	const isOpen = shallowRef(false);
	let initialRect: DOMRect | undefined;
	let closedByScroll = false;

	const open = computed({
		get: () => isOpen.value,
		set: (value) => {
			if (value) {
				initialRect = anchor.value?.getBoundingClientRect();
				closedByScroll = false;
			}
			isOpen.value = value;
		}
	});

	const handleScroll = (event: Event) => {
		if (!anchor.value || !(event.target as Node).contains(anchor.value)) return;
		const rect = anchor.value.getBoundingClientRect();
		const movedX = props.closeOnScroll !== "vertical" && rect.left !== initialRect?.left;
		const movedY = props.closeOnScroll !== "horizontal" && rect.top !== initialRect?.top;
		if (!movedX && !movedY) return;
		closedByScroll = true;
		open.value = false;
	};

	// Capture: scroll events of inner containers do not bubble to the window
	useEventListener(() => (isOpen.value && props.closeOnScroll ? window : undefined), "scroll", handleScroll, { capture: true, passive: true });

	// Reka focuses the trigger on close, which would scroll the field back into view
	const handleCloseAutoFocus = (event: Event) => {
		if (!closedByScroll) return;
		event.preventDefault();
		trigger.value?.$el.focus({ preventScroll: true });
	};

	const content = computed<SDateInputBaseProps["content"]>(() => ({
		onCloseAutoFocus: handleCloseAutoFocus,
		...(props.content ?? { align: "end" })
	}));

	return { open, content };
};
