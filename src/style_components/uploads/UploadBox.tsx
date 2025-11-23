import React, { useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { ButtonCommon } from "../StyleComponents";
import { UploadButton } from "../StyleComponents";
import { useTranslation } from "react-i18next";
import { UI_KEYS } from "@/lib/ui-keys";
interface Props {
  onUpload: (file: File) => void;
  onClose: () => void; // ✅ allow closing modal
}

export default function UploadBox({ onUpload, onClose }: Props) {
  const { t } = useTranslation();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleSave = () => {
    if (selectedFile) {
      onUpload(selectedFile);
      onClose();
    }
  };

  return (
    <div className="z-50000 fixed inset-0 flex items-center justify-center bg-[rgba(187,187,187,0.4)]">
      <div
        className={clsx("w-[360px] h-[200px] rounded-[10px] py-2.5 px-4 bg-white border-gray-100 outline-dashed flex flex-col items-center", { dragOver })}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <FiUploadCloud size={36}  color="#0d87eb"/>
        <p>{t(UI_KEYS.uploadBox.title, "Drop Excel file here or click to upload")}</p>
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          hidden
          onChange={(e) => {
            if (e.target.files?.length) {
              setSelectedFile(e.target.files[0]);
            }
          }}
        />
        <UploadButton onClick={handleClick} className="mt-2.5 bg-blue-500 hover:bg-blue-600 text-white" size="sm"/>

        <div className="my-2.5"> {selectedFile && <p className="text-red-500" >{selectedFile.name}</p>}</div>

        <div className="flex justify-between gap-2.5 mt-auto mb-2.5 w-full">
          <ButtonCommon variant="submit" onClick={handleSave} disabled={!selectedFile} className="flex-1">
            {t(UI_KEYS.button.save, "Save file")}
          </ButtonCommon>
          <ButtonCommon className="flex-1" onClick={onClose}>
            {t(UI_KEYS.button.cancel, "Cancel")}
          </ButtonCommon>
        </div>
      </div>
    </div>
  );
}
