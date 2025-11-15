import React from "react";
import { useTranslation } from "react-i18next";
import Modal from "../modal";
import { UI_KEYS } from "@/lib/ui-keys";

type AnimationType = "scale" | "slide" | "fade" | "bounce";

interface AnimatedInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  animation?: AnimationType;
  title: string;
  titleKey?: string; // Translation key for title
  description: string;
  descriptionKey?: string; // Translation key for description
  bulletPoints?: string[];
  bulletPointsKeys?: string[]; // Translation keys for bullet points
  accentColor?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300",
  green: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300",
  purple: "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300",
  orange: "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300",
};

export default function AnimatedInfoModal({
  isOpen,
  onClose,
  animation = "scale",
  title,
  titleKey,
  description,
  descriptionKey,
  bulletPoints = [],
  bulletPointsKeys,
  accentColor = "blue",
  size = "md",
}: AnimatedInfoModalProps) {
  const { t } = useTranslation();
  const colorClasses = colorMap[accentColor] ?? colorMap.blue;
  
  // Use translation keys if provided, otherwise use props
  const displayTitle = titleKey ? t(titleKey, title) : title;
  const displayDescription = descriptionKey ? t(descriptionKey, description) : description;
  
  // Use translation keys if provided, otherwise use bulletPoints as-is
  const displayBulletPoints = bulletPointsKeys 
    ? bulletPointsKeys.map(key => t(key, key))
    : bulletPoints;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={displayTitle} animation={animation} size={size}>
      <div className="space-y-4">
        <p className="text-gray-700 dark:text-gray-300">{displayDescription}</p>

        {displayBulletPoints.length > 0 && (
          <div className={`rounded-lg border p-4 ${colorClasses}`}>
            <h4 className="font-medium mb-2">
              {t(UI_KEYS.animatedInfoModal.animationProperties, "Animation Properties")}
            </h4>
            <ul className="text-sm space-y-1">
              {displayBulletPoints.map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
}

