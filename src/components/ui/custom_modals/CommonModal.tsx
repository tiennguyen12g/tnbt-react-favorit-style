import React, { type SetStateAction } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../modal";
import { ButtonCommon } from "@/style_components/StyleComponents";
import { UI_KEYS } from "@/lib/ui-keys";

interface Props {
  setIsOpen: React.Dispatch<SetStateAction<boolean>>;
  isOpen: boolean;
  content?: string;
  contentKey?: string; // Translation key for content
  contentParams?: Record<string, string | number>; // Parameters for content interpolation
  title?: string;
  titleKey?: string; // Translation key for title
  size?: "md" | "sm" | "lg" | "xl";
  animation?: 'scale' | 'slide' | 'fade' | 'bounce';
  showCloseBtn?: boolean;
}

export default function CommonModal({ 
  setIsOpen, 
  isOpen, 
  content,
  contentKey,
  contentParams,
  title,
  titleKey,
  size = "md", 
  animation = "scale", 
  showCloseBtn = true 
}: Props) {
  const { t } = useTranslation();
  
  // Use translation keys if provided, otherwise use props or defaults
  const displayTitle = titleKey 
    ? t(titleKey, title || "My Modal") 
    : title || t(UI_KEYS.commonModal.title, "My Modal");
  const displayContent = contentKey 
    ? t(contentKey, { defaultValue: content || "", ...contentParams }) 
    : content || "";
  
  return (
    <>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={displayTitle} size={size} animation={animation}>
        <p>{displayContent}</p>
        {showCloseBtn && (
          <div className="w-full flex justify-center items-center mt-3">
            <ButtonCommon onClick={() => setIsOpen(false)}>
              {t(UI_KEYS.commonModal.close, "Close")}
            </ButtonCommon>
          </div>
        )}
      </Modal>
    </>
  );
}
