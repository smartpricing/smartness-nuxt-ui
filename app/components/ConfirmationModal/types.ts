import type { ButtonProps, ModalProps } from "@nuxt/ui";

export interface SConfirmModalProps {
	message?: string
	/** Called on confirm; the modal answers true once it resolves. When it throws, the modal stays open with `errorMessage`. */
	action?: () => void | Promise<void>
	/** Shown when `action` throws. */
	errorMessage?: string
	loading?: boolean
	destructive?: boolean
	confirmProps?: ButtonProps
	cancelProps?: ButtonProps
	headerIcon?: string
	modalProps?: ModalProps
}

export interface ConfirmOptions extends SConfirmModalProps {
	/** Shorthand for `modalProps.title` */
	title?: ModalProps["title"]
}
