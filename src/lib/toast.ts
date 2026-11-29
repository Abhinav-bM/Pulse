import { toast as sonner, type ExternalToast } from "sonner";

type ToastOptions = Pick<ExternalToast, "id" | "description" | "action">;

/**
 * Pulse toasts. Success/info auto-dismiss after 5s.
 * Warnings/errors stay until dismissed: the user must see them.
 */
export const toast = {
  success: (title: string, options?: ToastOptions) =>
    sonner.success(title, { duration: 5000, ...options }),
  info: (title: string, options?: ToastOptions) =>
    sonner.info(title, { duration: 5000, ...options }),
  warning: (title: string, options?: ToastOptions) =>
    sonner.warning(title, { duration: Infinity, ...options }),
  error: (title: string, options?: ToastOptions) =>
    sonner.error(title, { duration: Infinity, ...options }),
  dismiss: sonner.dismiss,
};
