import React, { useState } from "react";
import UploadBox from "./UploadBox";
import { ButtonCommon } from "../StyleComponents";
import { UploadButton } from "../StyleComponents";
export default function UploadExample() {
  const [showUpload, setShowupload] = useState(false);
  const handleUpload = (file: File) => {
    console.log("file", file.name);
  };
  return (
    <div>
      <UploadButton onClick={() => setShowupload(true)} />
      {showUpload && <UploadBox onUpload={handleUpload} onClose={() => setShowupload(false)} />}
    </div>
  );
}
