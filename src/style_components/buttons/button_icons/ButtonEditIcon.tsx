import React from 'react';
import clsx from "clsx";
import { MdModeEditOutline } from "react-icons/md";
interface Props {
  className?: string;           // e.g. "text-gray-600 hover:text-gray-900"
  size?: number;
  onClick?: () => void;
}
export default function ButtonEditIcon({ className = "text-blue-500 hover:text-blue-600", size = 16, onClick }: Props) {
  return (
    <MdModeEditOutline
      size={size}
      onClick={onClick}
      // do NOT pass color prop, use tailwind text classes instead
      className={clsx("cursor-pointer transition-colors hover:scale-[1.2]", className)}
    />
  );
}
