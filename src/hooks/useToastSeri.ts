import { useToastStore } from "./zustand/toastStore";
import type { NotificationType, NotificationPosition } from "../components/ui/toast";

/**
 * useToastSeri - Hook for managing toast notifications
 * 
 * This hook provides methods to show toast notifications.
 * All components using this hook share the same toast state.
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { successToast, errorToast } = useToastSeri();
 *   
 *   const handleClick = () => {
 *     successToast("Success!", "Operation completed");
 *   };
 * }
 * ```
 */
export function useToastSeri() {
  const { notificationToasts, addToast, removeToast, setNotificationToasts } = useToastStore();

  const successToast = (
    title: string,
    message?: string,
    duration = 3000,
    position?: NotificationPosition,
    className?: string
  ) => addToast("success", title, message, duration, position, className);

  const errorToast = (
    title: string,
    message?: string,
    duration = 5000,
    position?: NotificationPosition,
    className?: string
  ) => addToast("error", title, message, duration, position, className);

  const warningToast = (
    title: string,
    message?: string,
    duration = 4000,
    position?: NotificationPosition,
    className?: string
  ) => addToast("warning", title, message, duration, position, className);

  const infoToast = (
    title: string,
    message?: string,
    duration = 4000,
    position?: NotificationPosition,
    className?: string
  ) => addToast("info", title, message, duration, position, className);

  const loadingToast = (
    title: string,
    message?: string,
    position?: NotificationPosition,
    className?: string
  ) => addToast("loading", title, message, undefined, position, className);

  return {
    notificationToasts,
    setNotificationToasts,
    successToast,
    errorToast,
    warningToast,
    infoToast,
    loadingToast,
    removeToast,
    addToast,
  };
}
