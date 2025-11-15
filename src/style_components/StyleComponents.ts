import GradientButton from "./buttons/GradientButton";
import GroupButton from "./buttons/GroupButton";
import ButtonCommon from "./buttons/ButtonCommon";
import ButtonBlur from "./buttons/ButtonBlur";
import ButtonBorderGradient from "./buttons/ButtonBorderGradient";
import Button from "@/components/ui/button";
import Select from "./selects/Select";
import SelectGray from "./selects/SelectGray";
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

// ! Types
import type { TableHeader, TableData, TableRow } from "./tables/TableWithDragColumn";

// Library
import Notification, { type NotificationPosition, type NotificationType, type NotificationProps } from "@/components/ui/toast";
import Modal from "@/components/ui/modal";

// Translation keys
export { UI_KEYS } from "@/lib/ui-keys";

// Hooks
import { useToastSeri } from "@/hooks/useToastSeri";

export {
  // -- Buttons
  GradientButton,
  GroupButton,
  ButtonCommon,
  ButtonBlur,
  ButtonBorderGradient,
  Button,

  //-- Selects
  Select,
  SelectGray,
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

  // -- Notification
  Notification,
  Modal,

  // -- Hooks
  useToastSeri,
};

export type { TableHeader, TableData, TableRow, NotificationPosition, NotificationProps, NotificationType };
