import React, { useMemo } from "react";
import Notification, { type NotificationPosition } from "../../components/ui/toast";
import { useToastStore } from "../../hooks/zustand/toastStore";

// Helper function to get position classes
const getPositionClasses = (position: NotificationPosition = "top-right"): string => {
  const positionMap: Record<NotificationPosition, string> = {
    "top-left": "fixed top-4 left-4",
    "top-center": "fixed top-4 left-1/2 -translate-x-1/2",
    "top-right": "fixed top-4 right-4",
    "bottom-left": "fixed bottom-4 left-4",
    "bottom-center": "fixed bottom-4 left-1/2 -translate-x-1/2",
    "bottom-right": "fixed bottom-4 right-4",
  };
  return positionMap[position];
};

/**
 * ToastContainer - A reusable toast container component
 * 
 * Add this component once at your app root level, then use the toast hooks anywhere.
 * 
 * @example
 * ```tsx
 * // In App.tsx or main layout
 * import { ToastContainer } from "@tnbt/react-favorit-style";
 * 
 * function App() {
 *   return (
 *     <>
 *       <YourApp />
 *       <ToastContainer />
 *     </>
 *   );
 * }
 * 
 * // In any component
 * import { useToastSeri } from "@tnbt/react-favorit-style";
 * 
 * function MyComponent() {
 *   const { successToast, errorToast } = useToastSeri();
 *   
 *   const handleClick = () => {
 *     successToast("Success!", "Operation completed");
 *   };
 * }
 * const {
  successToast,    // (title, message?, duration?, position?, className?)
  errorToast,     // (title, message?, duration?, position?, className?)
  warningToast,   // (title, message?, duration?, position?, className?)
  infoToast,      // (title, message?, duration?, position?, className?)
  loadingToast,   // (title, message?, position?, className?) - no duration
  addToast,       // (type, title, message?, duration?, position?, className?)
  removeToast,    // (id) - manually remove a toast
  setNotificationToasts, // For advanced usage
} = useToastSeri();
 * ```
 */
export default function ToastContainer() {
  const { notificationToasts, removeToast } = useToastStore();

  // Group toasts by position
  const toastsByPosition = useMemo(() => {
    const grouped: Record<NotificationPosition, typeof notificationToasts> = {
      "top-left": [],
      "top-center": [],
      "top-right": [],
      "bottom-left": [],
      "bottom-center": [],
      "bottom-right": [],
    };

    notificationToasts.forEach((toast) => {
      const position = toast.position || "top-right";
      grouped[position].push(toast);
    });

    return grouped;
  }, [notificationToasts]);

  // Don't render anything if there are no toasts
  if (notificationToasts.length === 0) {
    return null;
  }

  return (
    <>
      {/* Render toasts grouped by position */}
      {(Object.keys(toastsByPosition) as NotificationPosition[]).map((position) => {
        const toasts = toastsByPosition[position];
        if (toasts.length === 0) return null;

        return (
          <div key={position} className={`${getPositionClasses(position)} z-50 space-y-2`}>
            {toasts.map((toast) => (
              <Notification key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
            ))}
          </div>
        );
      })}
    </>
  );
}
