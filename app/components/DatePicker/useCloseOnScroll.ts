import type { Ref } from "vue";
import type { SDateInputBaseProps } from "./types";
import { useEventListener } from "@vueuse/core";
import { computed, shallowRef } from "vue";

/**
 * Open state of a picker's popover, closed when a scroll moves the field on the
 * axis set by `closeOnScroll`. Scrolling inside the calendar never closes it.
 *
 *   const open = useCloseOnScroll(props, anchor);
 *   <UPopover v-model:open="open" :reference="anchor" />
 */
export const useCloseOnScroll = (props: Pick<SDateInputBaseProps, "closeOnScroll">, anchor: Ref<HTMLElement | undefined>) => {
	const isOpen = shallowRef(false);
	let initialRect: DOMRect | undefined;

	const open = computed({
		get: () => isOpen.value,
		set: (value) => {
			initialRect = value ? anchor.value?.getBoundingClientRect() : undefined;
			isOpen.value = value;
		}
	});

	const handleScroll = () => {
		const rect = anchor.value?.getBoundingClientRect();
		const movedX = props.closeOnScroll !== "vertical" && rect?.left !== initialRect?.left;
		const movedY = props.closeOnScroll !== "horizontal" && rect?.top !== initialRect?.top;
		if (movedX || movedY) open.value = false;
	};

	// Capture: scroll events of inner containers do not bubble to the window
	useEventListener(() => (isOpen.value && props.closeOnScroll ? window : undefined), "scroll", handleScroll, { capture: true, passive: true });

	return open;
};
