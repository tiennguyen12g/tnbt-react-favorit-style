import React from "react";

import { ButtonCommon, icons, SuccessProcessing } from "../StyleComponents";
export default function AnimationExample() {
  const [showLoading, setShowLoading] = React.useState(false);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  return (
    <div>
      <ButtonCommon
        onClick={() => {
          setIsProcessing(true);
          setIsSuccess(false);
          setShowLoading(true);
        }}
      >
        Start Processing
      </ButtonCommon>
      <ButtonCommon
        onClick={() => {
          // Simulate API success response
          setIsProcessing(false);
          setIsSuccess(true);
        }}
      >
        Set Success Result
      </ButtonCommon>
      <ButtonCommon
        onClick={() => {
          // Simulate API error response
          setIsProcessing(false);
          setIsSuccess(false);
        }}
      >
        Set Error Result
      </ButtonCommon>
      <ButtonCommon
        onClick={() => {
          setShowLoading(false);
          setIsProcessing(false);
        }}
      >
        Close loading
      </ButtonCommon>

      {/* {showLoading && (
        <SuccessProcessing
          isProcessing={isProcessing}
          statusSuccess={isSuccess}
          setStateClose={setShowLoading}
          successText="Upload completed!"
          errorText="Upload failed!"
          waitingText="Uploading file..."
          updateData={() => {
            console.log("Data updated!");
          }}
        />
      )} */}

      {/* Small size */}
      {/* <SuccessProcessing
        isProcessing={isProcessing}
        statusSuccess={isSuccess}
        setStateClose={setShowLoading}
        successText="Done!"
        errorText="Failed!"
        waitingText="Processing..."
        size="sm"
        messageText="This is an additional message."
        newButtonText="Another Task"
        isNewButton={true}
        newButtonOnClick={() => {
          console.log("New button clicked!");
        }}
      /> */}

      {/* Medium size (default) */}
      {/* <SuccessProcessing
        isProcessing={isProcessing}
        statusSuccess={isSuccess}
        setStateClose={setShowLoading}
        successText="Done!"
        errorText="Failed!"
        waitingText="Processing..."
        size="md"
         messageText="This is an additional message. This is an additional message. "

        newButtonText="Another Task"
        isNewButton={true}
        newButtonOnClick={() => {
          console.log("New button clicked!");
        }}
      /> */}

      {showLoading && <SuccessProcessing
        isProcessing={isProcessing}
        statusSuccess={isSuccess}
onCloseBox={()=>setShowLoading(false)}
        size="sm"
        successText="Successful!"
        errorText="Failed!"
        waitingText="Creating account..."
        messageText="This is an additional message."
        newButtonText="Another Task"
        isNewButton={true}
        newButtonOnClick={() => {
          console.log("New button clicked!");
        }}
        isAutoNavigate={true}
        navigateDelaySeconds={3} // 3 seconds
        autoNavigateFunction={() => {
          console.log("navigate");
        }}
      />}
    </div>
  );
}
