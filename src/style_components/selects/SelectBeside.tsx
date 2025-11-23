import React, { useState, useRef, useEffect } from "react";
import { FaCheck, FaChevronDown } from "react-icons/fa6";
import { FcFilledFilter } from "react-icons/fc";
import { IoMdArrowDropdown } from "react-icons/io";

import clsx from "clsx";

interface Option {
  key: string;
  label: string;
  icon?: React.ReactNode | string; // Icon can be ReactNode or image src string
}

interface SelectBesideProps {
  label?: string;
  lableHidden?: boolean;
  options: Option[];
  value: string;
  onChange: (key: string) => void;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  placeHolder?: string;
  isUsePlaceHolder?: boolean;
  size?: "sm" | "md" | "lg";
  isShowIcon?: boolean;
  position?: "left" | "right"; // Position dropdown to left or right of button
    isShowDropdownIcon?: boolean;
    buttonClassName?: string;
}

const sizeClasses = {
  sm: "px-2.5 py-1.25 text-sm",
  md: "px-3 py-1.75 text-base",
  lg: "px-4.5 py-2.25 text-lg",
};

export default function SelectBeside({
  label,
  lableHidden = false,
  options,
  value,
  onChange,
  className,
  fullWidth,
  disabled,
  placeHolder = "Select an option",
  size = "sm",
  isShowIcon = false,
  isUsePlaceHolder,
  position = "right", // Default to right side
  isShowDropdownIcon = true,
  buttonClassName = "",
  
}: SelectBesideProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Find selected option label
  const selectedOption = options.find((opt) => opt.key === value);
  const displayLabel = selectedOption?.label ? selectedOption.label : (isUsePlaceHolder ? placeHolder : "");

  // Close dropdown when clicking outside
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("click", close);
    }
    return () => document.removeEventListener("click", close);
  }, [open]);

  const handleSelect = (key: string) => {
    onChange(key);
    setOpen(false);
  };

  return (
    <div className={clsx(`relative ${fullWidth ? "w-full" : ""} ${className || ""}`,)} ref={containerRef}>
      {label && <label className="block mb-1 text-sm font-medium text-gray-200">{label}</label>}
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen(!open)}
        className={clsx(
          `
          w-full bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 rounded-sm 
          border border-gray-300 outline-none 
          focus:outline-none focus:ring-1 focus:ring-blue-300 focus:border-blue-500
          transition-all duration-200
          disabled:opacity-50 disabled:cursor-not-allowed 
          hover:border-gray-400
          flex items-center justify-between
        `,
          sizeClasses[size],
          buttonClassName
        )}
      >
        {isShowIcon && <FcFilledFilter size={20} />}
        <span className="truncate flex items-center justify-center gap-2 flex-1">
          {/* Show icon in button if selected option has icon */}
          {selectedOption?.icon && (
            <span className="flex-shrink-0">
              {typeof selectedOption.icon === "string" ? (
                <img src={selectedOption.icon} alt="" className="w-4 h-4 object-contain" />
              ) : (
                selectedOption.icon
              )}
            </span>
          )}
          {!lableHidden && displayLabel}
        </span>
        {isShowDropdownIcon && (<FaChevronDown className={`ml-2 h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />)}
      </button>

      {open && (
        <div
          ref={dropdownRef}
          className={clsx(
            "absolute z-[2000] min-w-[200px]",
            "bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-300",
            "rounded-lg shadow-xl overflow-hidden",
            // Horizontal positioning (left or right of button)
            position === "left" 
              ? "right-full mr-2 top-0" // Show to the left of button
              : "left-full ml-2 top-0" // Show to the right of button
          )}
        >
          <div className="max-h-60 overflow-auto">
            {isUsePlaceHolder && (
              <div
                onClick={() => handleSelect("")}
                className={clsx(
                  "px-2.5 py-1.5 text-gray-900 cursor-pointer transition-colors duration-150",
                  "flex items-center",
                  "border-b border-gray-300",
                  "hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-200"
                )}
              >
                <FaCheck color="transparent" />
                <span className="flex justify-center items-center flex-1">{placeHolder}</span>
              </div>
            )}
            {options.map((option) => {
              const isSelected = option.key === value;
              return (
                <div
                  key={option.key}
                  onClick={() => handleSelect(option.key)}
                  className={clsx(
                    "px-2.5 py-1.5 text-gray-900 cursor-pointer transition-colors duration-150",
                    "flex items-center",
                    isSelected && "bg-gradient-to-r from-gray-100 to-gray-200 font-medium",
                    "hover:bg-gradient-to-r hover:from-gray-100 hover:to-blue-300"
                  )}
                >
                  {isSelected ? (
                    <FaCheck size={22} className="h-4 w-4 text-[#00bb19] flex-shrink-0" />
                  ) : (
                    <FaCheck color="transparent" />
                  )}
                  {/* Render icon if provided */}
                  {option.icon && (
                    <span className="flex-shrink-0 mr-2 ml-2">
                      {typeof option.icon === "string" ? (
                        <img src={option.icon} alt="" className="w-5 h-5 object-contain" />
                      ) : (
                        option.icon
                      )}
                    </span>
                  )}
                  <span className="flex justify-center items-center flex-1">{option.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
