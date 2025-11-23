import React from "react";
import { useTranslation } from "react-i18next";
import ButtonCommon from "./ButtonCommon";
import { icons } from "../icons/Icons";
import { UI_KEYS } from "@/lib/ui-keys";

// Extract props type from ButtonCommon component
type ButtonCommonProps = React.ComponentProps<typeof ButtonCommon>;

// Extend ButtonCommonProps but make children optional since we'll use translation
interface FavoriteButtonProps extends Omit<ButtonCommonProps, "children"> {
  children?: React.ReactNode; // Optional, will use translation if not provided
}

/**
 * DownloadButton - A reusable download button component
 * 
 * @example
 * ```tsx
 * <DownloadButton onClick={() => handleDownload()} />
 * <DownloadButton size="lg" variant="submit" />
 * ```
 */
export function DownloadButton({
  children,
  size = "sm",
  variant = "default",
  disabled = false,
  fullWidth = false,
  className,
  onClick,
  type = "button",
  ...restProps
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  
  return (
    <ButtonCommon
      icon={icons.download}
      iconPosition="left"
      size={size}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
      onClick={onClick}
      type={type}
      {...restProps}
    >
      {children || t(UI_KEYS.button.download, "Download")}
    </ButtonCommon>
  );
}

/**
 * UploadButton - A reusable upload file button component
 * 
 * @example
 * ```tsx
 * <UploadButton onClick={() => handleUpload()} />
 * <UploadButton size="lg" variant="submit" />
 * ```
 */
export function UploadButton({
  children,
  size = "sm",
  variant = "default",
  disabled = false,
  fullWidth = false,
  className,
  onClick,
  type = "button",
  ...restProps
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  
  return (
    <ButtonCommon
      icon={icons.upload_file}
      iconPosition="left"
      size={size}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
      onClick={onClick}
      type={type}
      {...restProps}
    >
      {children || t(UI_KEYS.button.uploadFile, "Upload File")}
    </ButtonCommon>
  );
}

/**
 * UploadCloudButton - A reusable cloud upload button component
 * 
 * @example
 * ```tsx
 * <UploadCloudButton onClick={() => handleCloudUpload()} />
 * <UploadCloudButton size="lg" variant="submit" />
 * ```
 */
export function UploadCloudButton({
  children,
  size = "sm",
  variant = "default",
  disabled = false,
  fullWidth = false,
  className,
  onClick,
  type = "button",
  ...restProps
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  
  return (
    <ButtonCommon
      icon={icons.upload_cloud}
      iconPosition="left"
      size={size}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
      onClick={onClick}
      type={type}
      {...restProps}
    >
      {children || t(UI_KEYS.button.uploadCloud, "Upload to Cloud")}
    </ButtonCommon>
  );
}

// You can add more favorite buttons here following the same pattern
// For example:

/**
 * SaveButton - A reusable save button component
 * 
 * @example
 * ```tsx
 * <SaveButton onClick={() => handleSave()} />
 * <SaveButton size="lg" variant="submit" />
 * ```
 */
export function SaveButton({
  children,
  size = "sm",
  variant = "submit",
  disabled = false,
  fullWidth = false,
  className,
  onClick,
  type = "button",
  ...restProps
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  
  return (
    <ButtonCommon
      icon={icons.check}
      iconPosition="left"
      size={size}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
      onClick={onClick}
      type={type}
      {...restProps}
    >
      {children || t(UI_KEYS.button.save, "Save")}
    </ButtonCommon>
  );
}

/**
 * EditButton - A reusable edit button component
 * 
 * @example
 * ```tsx
 * <EditButton onClick={() => handleEdit()} />
 * <EditButton size="sm" variant="info" />
 * ```
 */
export function EditButton({
  children,
  size = "sm",
  variant = "info",
  disabled = false,
  fullWidth = false,
  className,
  onClick,
  type = "button",
  ...restProps
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  
  return (
    <ButtonCommon
      // icon={icons.edit}
      iconPosition="left"
      size={size}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
      onClick={onClick}
      type={type}
      {...restProps}
    >
      ✏️ {children || t(UI_KEYS.button.edit, "Edit")}
    </ButtonCommon>
  );
}

/**
 * DeleteButton - A reusable delete button component
 * 
 * @example
 * ```tsx
 * <DeleteButton onClick={() => handleDelete()} />
 * <DeleteButton size="sm" variant="delete" />
 * ```
 */
export function DeleteButton({
  children,
  size = "sm",
  variant = "delete",
  disabled = false,
  fullWidth = false,
  className,
  onClick,
  type = "button",
  ...restProps
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  
  return (
    <ButtonCommon
      icon={icons.delete}
      iconPosition="left"
      size={size}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
      onClick={onClick}
      type={type}
      {...restProps}
    >
      {children || t(UI_KEYS.button.delete, "Delete")}
    </ButtonCommon>
  );
}

/**
 * AddButton - A reusable add button component
 * 
 * @example
 * ```tsx
 * <AddButton onClick={() => handleAdd()} />
 * <AddButton size="sm" variant="info" />
 * ```
 */
export function AddButton({
  children,
  size = "sm",
  variant = "info",
  disabled = false,
  fullWidth = false,
  className,
  onClick,
  type = "button",
  ...restProps
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  
  return (
    <ButtonCommon
      icon={icons.add_circle}
      iconPosition="left"
      size={size}
      variant={variant}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
      onClick={onClick}
      type={type}
      {...restProps}
    >
      {children || t(UI_KEYS.button.add, "Add")}
    </ButtonCommon>
  );
}

