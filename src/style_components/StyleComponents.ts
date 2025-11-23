import { GradientButton, GroupButton, ButtonCommon, ButtonBlur, ButtonBorderGradient, ButtonCloseIcon, ButtonDeleteIcon, ButtonEditIcon } from "./buttons";

import { DownloadButton, UploadButton, UploadCloudButton, SaveButton, EditButton, DeleteButton, AddButton } from "./buttons/ListFavoritButton";
import Button from "@/components/ui/button";
import Select from "./selects/Select";
import SelectGray from "./selects/SelectGray";
import SelectBeside from "./selects/SelectBeside";
import Dropdown from "./dropdowns/Dropdown";

import TableWithResizeColumn from "./tables/TableWithResizeColumn";
import TableWithDragColumn from "./tables/TableWithDragColumn";
import TableCommon from "./tables/TableCommon";

import Search from "./searchs/Search";
import Input from "./inputs/Input";

import { icons } from "./icons/Icons";
import { iconSizeClasses } from "./constants/styleConstants";

import ConfirmDelete from "@/components/ui/custom_modals/ComfirmDelete";
import ConfirmLogout from "@/components/ui/custom_modals/ConfirmLogout";
import ConfirmResetSettings from "@/components/ui/custom_modals/ComfirmResetSettings";
import AnimatedInfoModal from "@/components/ui/custom_modals/AnimatedInfoModal";
import StatusModal from "@/components/ui/custom_modals/StatusModal";
import CommonModal from "@/components/ui/custom_modals/CommonModal";

import UploadBox from "./uploads/UploadBox";
// ! Types
import type { TableHeader, TableData, TableRow } from "./tables/TableWithDragColumn";

// Library
import Notification, { type NotificationPosition, type NotificationType, type NotificationProps } from "@/components/ui/toast";
import Modal from "@/components/ui/modal";

// Translation keys
export { UI_KEYS } from "@/lib/ui-keys";

// Hooks
import { useToastSeri } from "@/hooks/useToastSeri";
import { useToastStore } from "@/hooks/zustand/toastStore";
// Toast Container
import ToastContainer from "./examples/ToastComponent";


// Animations
import {SuccessProcessing} from "@/components/ui/animation/SuccessProcessing";
export {
  // -- Buttons
  GradientButton,
  GroupButton,
  ButtonCommon,
  ButtonBlur,
  ButtonBorderGradient,
  ButtonCloseIcon,
  ButtonDeleteIcon,
  ButtonEditIcon,
  Button,
  // -- Favorite Buttons
  DownloadButton,
  UploadButton,
  UploadCloudButton,
  SaveButton,
  EditButton,
  DeleteButton,
  AddButton,

  //-- Selects
  Select,
  SelectGray,
  SelectBeside,
  Dropdown,

  // -- Tables
  TableWithDragColumn,
  TableWithResizeColumn,
  TableCommon,

  // -- Inputs
  Search,
  Input,

  // -- Icons
  icons,
  iconSizeClasses,

  // -- Modals
  ConfirmDelete,
  ConfirmLogout,
  ConfirmResetSettings,
  AnimatedInfoModal,
  StatusModal,
  CommonModal,
  UploadBox,

  // -- Notification
  Notification,
  Modal,
  ToastContainer,

  // -- Hooks
  useToastSeri,
  useToastStore,

  // -- Animations
  SuccessProcessing,
};

export type { 
  TableHeader, 
  TableData, 
  TableRow, 
  NotificationPosition, 
  NotificationProps, 
  NotificationType 
};

// Export toast types
export type { NotificationProps_Extend } from "@/hooks/zustand/toastStore";
