import { create } from "zustand";
import type { NotificationType, NotificationPosition, NotificationProps } from "../../components/ui/toast";

// Extended notification props with id
export interface NotificationProps_Extend extends NotificationProps {
  id: string | number;
}

// Toast store state
interface ToastState {
  notificationToasts: NotificationProps_Extend[];
  nextId: number;
  currentToastId: number | null;
  
  // Actions
  addToast: (
    type: NotificationType,
    title: string,
    message?: string,
    duration?: number,
    position?: NotificationPosition,
    className?: string
  ) => number;
  removeToast: (id: number | string) => void;
  setNotificationToasts: (toasts: NotificationProps_Extend[] | ((prev: NotificationProps_Extend[]) => NotificationProps_Extend[])) => void;
  setCurrentToastId: (id: number | null) => void;
}

export const useToastStore = create<ToastState>((set, get) => ({
  notificationToasts: [],
  nextId: 1,
  currentToastId: null,

  addToast: (
    type: NotificationType,
    title: string,
    message?: string,
    duration?: number,
    position?: NotificationPosition,
    className?: string
  ) => {
    const id = get().nextId;
    const newToast: NotificationProps_Extend = {
      id,
      type,
      title,
      message,
      showIcon: true,
      duration,
      position: position || "top-right",
      className,
      onClose: () => {}, // Will be set by ToastContainer
    };

    set((state) => ({
      notificationToasts: [...state.notificationToasts, newToast],
      nextId: state.nextId + 1,
    }));

    return id;
  },

  removeToast: (id: number | string) => {
    set((state) => ({
      notificationToasts: state.notificationToasts.filter((toast) => toast.id !== id),
    }));
  },

  setNotificationToasts: (toasts) => {
    set((state) => ({
      notificationToasts: typeof toasts === "function" ? toasts(state.notificationToasts) : toasts,
    }));
  },

  setCurrentToastId: (id: number | null) => {
    set({ currentToastId: id });
  },
}));
