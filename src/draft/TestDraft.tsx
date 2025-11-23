import { SuccessProcessing } from "./SuccessProcessing";
import React from "react";
import { ButtonCommon } from "../style_components/StyleComponents"
export default function TestDraft() {
  const [showLoading, setShowLoading] = React.useState(false);

  const [isSuccess, setIsSuccess] = React.useState(false);
  return (
    <div>
      <ButtonCommon
        onClick={() => {
          setShowLoading(true);
        }}
      >
        Start Processing
      </ButtonCommon>
      <ButtonCommon
        onClick={() => {
          setIsSuccess(false)
        }}
      >
        reset
      </ButtonCommon>
      <ButtonCommon
        onClick={() => {
          // Simulate API success response
          setIsSuccess(true);
        }}
      >
        Set Success Result
      </ButtonCommon>
      <SuccessProcessing
        statusSuccess={isSuccess}
        setStateClose={setShowLoading}
        successText="Upload completed!"
        setStatusSuccess={setIsSuccess}
        waitingText="Uploading file..."
        updateData={() => {
          console.log("Data updated!");
        }}
      />
    </div>
  );
}
