/**
 * Translation keys for UI components
 * 
 * These keys should be used with react-i18next's useTranslation hook.
 * Projects using this package should provide translations for these keys.
 * 
 * Example usage:
 * ```tsx
 * import { useTranslation } from 'react-i18next';
 * import { UI_KEYS } from '@tnbt/react-favorit-style';
 * 
 * const { t } = useTranslation();
 * t(UI_KEYS.confirmDelete.title, "Delete")
 * ```
 */
export const UI_KEYS = {
  // ConfirmDelete component
  confirmDelete: {
    title: "confirmDelete.title",
    areYouSure: "confirmDelete.areYouSure",
    warning: "confirmDelete.warning",
    warningMessage: "confirmDelete.warningMessage",
    action: {
      cancel: "confirmDelete.action.cancel",
      delete: "confirmDelete.action.delete",
    },
  },

  // ConfirmLogout component
  confirmLogout: {
    title: "confirmLogout.title",
    heading: "confirmLogout.heading",
    description: "confirmLogout.description",
    remindContent: "confirmLogout.remindContent",
    action: {
      stayLoggedIn: "confirmLogout.action.stayLoggedIn",
      logout: "confirmLogout.action.logout",
    },
  },

  // ConfirmResetSettings component
  confirmResetSettings: {
    title: "confirmResetSettings.title",
    heading: "confirmResetSettings.heading",
    description: "confirmResetSettings.description",
    willBeReset: "confirmResetSettings.willBeReset",
    action: {
      resetSettings: "confirmResetSettings.action.resetSettings",
    },
  },

  // StatusModal component
  statusModal: {
    close: "statusModal.action.close",
  },

  // UploadBox component
  uploadBox: {
    title: "uploadBox.title",
    dragAndDrop: "uploadBox.dragAndDrop",
    or: "uploadBox.or",
    browseFiles: "uploadBox.browseFiles",
  },

  // CommonModal component
  commonModal: {
    title: "commonModal.title",
    close: "commonModal.action.close",
  },

  // AnimatedInfoModal component
  animatedInfoModal: {
    animationProperties: "animatedInfoModal.animationProperties",
  },

  // Common button texts
  button: {
    delete: "button.delete",
    cancel: "button.cancel",
    save: "button.save",
    submit: "button.submit",
    edit: "button.edit",
    close: "button.close",
    confirm: "button.confirm",
    back: "button.back",
    next: "button.next",
    hello: "button.hello",
    info: "button.info",
    download: "button.download",
    uploadFile: "button.uploadFile",
    uploadCloud: "button.uploadCloud",
    add: "button.addNew"
  },
} as const;

