import React, { useEffect, useState, useRef, useMemo } from "react";
import styles from "./SuccessProcessing.module.scss";
import classNames from "classnames/bind";
const cx = classNames.bind(styles);
import { Tooltip } from "react-tooltip";
import { ButtonCommon, ButtonCloseIcon } from "@/style_components/buttons";
import "react-tooltip/dist/react-tooltip.css";
import { motion } from "framer-motion";
import clsx from "clsx";

interface SuccessProcessingProps {
  // Processing state: true = show loading animation, false = show result
  isProcessing: boolean;

  // Result state: true = success (checkmark), false = error (X icon)
  // Only used when isProcessing = false
  statusSuccess: boolean;

  // Action to close the component
  //   setStateClose: React.Dispatch<React.SetStateAction<boolean>>;
  onCloseBox: () => void;
  // Function to update data in main component
  updateData?: () => void;

  // Text
  successText: string; // Text shown when success
  errorText?: string; // Text shown when error (defaults to successText if not provided)
  waitingText: string; // Text shown when processing
  messageText?: string; // Additional message text

  // Size prop
  size?: "sm" | "md" | "lg";

  // for new button to navigate
  isNewButton?: boolean;
  newButtonText?: string;
  newButtonOnClick?: () => void;

  isAutoNavigate?: boolean;
  navigateDelaySeconds?: number; //second
  autoNavigateFunction?: () => void;
}

// Size configurations
const sizeConfig = {
  sm: {
    svgSize: 60,
    radius: 2,
    strokeWidth: 3,
  },
  md: {
    svgSize: 80,
    radius: 3,
    strokeWidth: 4,
  },
  lg: {
    svgSize: 100,
    radius: 3,
    strokeWidth: 4,
  },
};

export function SuccessProcessing({
  isProcessing,
  statusSuccess,
  //   setStateClose,
  onCloseBox,
  successText = "Success!",
  errorText = "Failed!",
  waitingText = "Posting . . .",
  messageText,
  updateData,
  size = "md",
  isNewButton = false,
  newButtonText = "New",
  newButtonOnClick,
  isAutoNavigate = false,
  navigateDelaySeconds = 2,
  autoNavigateFunction,
}: SuccessProcessingProps) {
  // Calculate dimensions based on size
  const config = sizeConfig[size];
  const svgWidth = config.svgSize;
  const svgHeight = config.svgSize;
  const cxCenter = svgWidth / 2;
  const cyCenter = svgHeight / 2;
  const radiusBigCircle = svgWidth / 2;
  const paddingInner = svgWidth * 0.15; // ~20px for 120, scales proportionally 0.167
  const numberPoints = 7;
  const duration = 2;
  const radius = config.radius;
  const strokeWidth = config.strokeWidth;

  // Determine icon type and color based on statusSuccess (only when not processing)
  const showCheckmark = !isProcessing && statusSuccess;
  const showXIcon = !isProcessing && !statusSuccess;
  const iconColor = showXIcon ? "red" : "green"; // Color for circles and circle path

  // Build color for background icon - use explicit Tailwind classes (not dynamic strings)
  // Tailwind needs to see full class names at build time
  const bgColors = useMemo(() => {
    if (showXIcon) {
      return {
        light: "bg-red-300",
        lighter: "bg-red-200",
      };
    } else {
      return {
        light: "bg-green-300",
        lighter: "bg-green-200",
      };
    }
  }, [showXIcon]);

  // Margin bottom for button.
  const buttonMargin = useMemo(() => {
    const value = isAutoNavigate && statusSuccess ? "mb-4" : "mb-0";
    return value;
  }, [isAutoNavigate, statusSuccess]);
  // Scale values based on size
  const valuSizes = useMemo(() => {
    const baseSizes = [1, 2.5, 6, 8, 6, 2.5, 1];
    const scale = config.svgSize / 100; // Scale factor relative to lg (100px base)
    return baseSizes.map((s) => s * scale).join(";");
  }, [config.svgSize]);

  const keyTimeValue = "0;0.2;0.4;0.5;0.6;0.8;1";
  const color2 = "rgb(59, 75, 75); rgb(50, 106, 107); rgb(30, 178, 179);rgb(24, 199, 201); rgb(30, 178, 179); rgb(50, 106, 107);rgb(59, 75, 75)";
  const color3 = "rgb(245, 151, 28); rgb(255, 165, 92); rgb(248, 203, 145);rgb(255, 187, 252); rgb(248, 133, 233); rgb(253, 76, 238);rgb(253, 92, 159)";
  const color4 = "rgb(245, 28, 28); rgb(243, 61, 61); rgb(252, 117, 117);rgb(255, 187, 252); rgb(248, 133, 233); rgb(253, 76, 238);rgb(253, 92, 159)";
  const color5 = "rgb(245, 28, 28); rgb(243, 61, 61); rgb(252, 117, 117);rgb(195, 255, 187); rgb(133, 248, 148); rgb(76, 253, 76);rgb(36, 255, 91)";
  const paletteRedPink =
    "rgb(245, 28, 28); rgb(243, 61, 61); rgb(252, 117, 117); rgb(255, 122, 166); rgb(255, 155, 190); rgb(255, 185, 216); rgb(255, 218, 233)";

  const paletteRedGreen = "rgb(245, 28, 28); rgb(243, 61, 61); rgb(252, 117, 117); rgb(155, 255, 155); rgb(115, 240, 115); rgb(95, 220, 95); rgb(76, 200, 76)";

  const testColor = "rgb(245, 28, 28); rgb(255, 94, 0); rgb(255, 153, 71); rgb(255, 122, 166); rgb(168, 102, 255); rgb(211, 179, 255); rgb(245, 234, 255)";

  const renderSmallCircles2 = () => {
    const smallCircles = Array.from({ length: numberPoints }, (_, i) => i).map((_, i) => {
      const beginTime = -i * 0.2;
      return (
        <circle id="small-circle" cx={10} cy={svgHeight / 2} r={radius} fill="orange" key={i}>
          <animateMotion
            begin={beginTime}
            dur={duration}
            repeatCount="indefinite"
            keyPoints="0;0.1;0.5;0.9;1"
            keyTimes="0;0.2;0.5;0.8;1"
            path={`M0,0 a${radiusBigCircle - 10},${radiusBigCircle - 10} 0 1,1 0,1`}
            calcMode="ease-in-out"
          />
          <animate
            attributeName="r"
            begin={beginTime}
            dur={duration}
            repeatCount="indefinite"
            values={valuSizes}
            keyTimes={keyTimeValue}
            calcMode="ease-in-out"
          />
          <animate attributeName="fill" dur={duration} repeatCount="indefinite" values={color4} keyTimes="0;0.2;0.4;0.5;0.6;0.8;1" calcMode="ease-in-out" />
        </circle>
      );
    });
    return <g>{smallCircles}</g>;
  };

  // Refs for animations
  const pathCircleRef = useRef<SVGAnimateElement | null>(null);
  const checkMarkRef = useRef<SVGAnimateElement | null>(null);
  const xMarkRef = useRef<SVGAnimateElement | null>(null);
  const checkMarkOpacityRef = useRef<SVGAnimateElement | null>(null);
  const xMarkOpacityRef = useRef<SVGAnimateElement | null>(null);
  const circleAppearAroundRef1 = useRef<SVGAnimateElement | null>(null);
  const circleAppearAroundRef2 = useRef<SVGAnimateElement | null>(null);
  const circleSmallRefs = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));
  const circleBigRefs = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));
  const circleSmallMotions = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));
  const circleBigMotions = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));

  useEffect(() => {
    // When processing stops, start ALL animations together (concurrent)
    if (!isProcessing && pathCircleRef.current) {
      // Start circle animation
      pathCircleRef.current.beginElement();
      circleAppearAroundRef1.current?.beginElement();
      circleAppearAroundRef2.current?.beginElement();

      Array.from({ length: 8 }).forEach((_, index: number) => {
        circleSmallRefs.current[index]?.beginElement();
        circleBigRefs.current[index]?.beginElement();
        circleSmallMotions.current[index]?.beginElement();
        circleBigMotions.current[index]?.beginElement();
      });

      // Start icon animations concurrently (they will sync via keyTimes)
      // Checkmark animation has keyTimes="0;0.8;1" which means it waits until 80% before drawing
      // This syncs with when circles appear (at 0.8s)
      if (showCheckmark && checkMarkRef.current && checkMarkOpacityRef.current) {
        checkMarkRef.current.beginElement();
        checkMarkOpacityRef.current.beginElement();
      } else if (showXIcon && xMarkRef.current && xMarkOpacityRef.current) {
        xMarkRef.current.beginElement();
        xMarkOpacityRef.current.beginElement();
      }
    }
  }, [isProcessing, showCheckmark, showXIcon]);

  // Auto-navigation: redirect after delay when result is shown
  useEffect(() => {
    if (isAutoNavigate && !isProcessing && statusSuccess && autoNavigateFunction) {
      const timer = setTimeout(async () => {
        autoNavigateFunction();
      }, navigateDelaySeconds * 1000);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [isAutoNavigate, isProcessing, autoNavigateFunction, navigateDelaySeconds, statusSuccess]);

  const pi = Math.PI;

  function createCircleAround() {
    // Calculate coordinates for 8 points around the circle
    const arrayCoordinate = Array.from({ length: 8 }, (_, i) => i).map((_, index) => {
      const angle = (45 * index * pi) / 180;
      const distance = radiusBigCircle;
      const x = cxCenter + distance * Math.cos(angle - pi / 2);
      const y = cyCenter + distance * Math.sin(angle - pi / 2);
      return { x, y };
    });

    // Scale circle sizes based on SVG size
    const scaleFactor = config.svgSize / 100;
    const smallCircleRadius = 2.8 * scaleFactor;
    const bigCircleRadius = 3.4 * scaleFactor;

    // Scale transform values
    const translate1X = -50 * scaleFactor;
    const translate1Y = -50 * scaleFactor;
    const translate2X = -25 * scaleFactor;
    const translate2Y = -65 * scaleFactor;

    const pointSmall = Array.from({ length: 8 }, (_, i) => i).map((_, index) => {
      const coordinateGo = arrayCoordinate[index];
      const x = coordinateGo.x;
      const y = coordinateGo.y;
      return (
        <React.Fragment key={`small${index}`}>
          <circle cx={cxCenter} cy={cyCenter} r={smallCircleRadius} fill="transparent" key={`smallCircle${index}`}>
            <animateMotion
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              path={`M${cxCenter},${cyCenter} L${x},${y}`}
              ref={(el: any) => (circleSmallMotions.current[index] = el)}
            />
            <animate
              attributeName="fill"
              values={`transparent;transparent;${iconColor}; transparent`}
              keyTimes="0;0.8;0.81;1"
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              calcMode="linear"
              ref={(el: any) => (circleSmallRefs.current[index] = el)}
            />
          </circle>
        </React.Fragment>
      );
    });

    const pointBig = Array.from({ length: 8 }, (_, i) => i).map((_, index) => {
      const coordinateGo = arrayCoordinate[index];
      const x = coordinateGo.x;
      const y = coordinateGo.y;
      return (
        <React.Fragment key={`big${index}`}>
          <circle cx={cxCenter} cy={cyCenter} r={bigCircleRadius} fill="transparent" key={`bigCircle${index}`} id={`bigCircle${index}`}>
            <animateMotion
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              path={`M${cxCenter},${cyCenter} L${x},${y}`}
              ref={(el: any) => (circleBigMotions.current[index] = el)}
            />
            <animate
              attributeName="fill"
              values={`transparent;transparent;${iconColor}; transparent`}
              keyTimes="0;0.8;0.81;1"
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              calcMode="linear"
              ref={(el: any) => (circleBigRefs.current[index] = el)}
            />
          </circle>
        </React.Fragment>
      );
    });
    return (
      <>
        {/* Group circle-1 full opacity = 1 */}
        <g transform={`translate(${translate1X},${translate1Y})`}>
          <animate
            attributeName="opacity"
            values={`0;0  ;1  ;0.25;0`}
            keyTimes="0;0.6;0.8;0.81;1"
            dur="1.25s"
            begin="indefinite"
            repeatCount="1"
            calcMode="linear"
            ref={circleAppearAroundRef1}
          />
          {pointSmall}
        </g>

        {/* Group circle-2 has lower opacity = 0.25 */}
        <g transform={`translate(${translate2X},${translate2Y}) rotate(22.5 ${cxCenter} ${cyCenter})`}>
          <animate
            attributeName="opacity"
            values={`0; 0  ; 1   ; 0.25; 0`}
            keyTimes="0; 0.8; 0.81; 0.99; 1"
            dur="1.25s"
            begin="indefinite"
            repeatCount="1"
            calcMode="linear"
            ref={circleAppearAroundRef2}
          />
          {pointBig}
        </g>
      </>
    );
  }

  const handleCloseLoading = () => {
    // setStateClose(false);
    onCloseBox();
    if (updateData) {
      updateData();
    }
  };

  // Calculate checkmark dimensions and position
  const checkmarkScale = useMemo(() => {
    return config.svgSize / 100;
  }, [config.svgSize]);

  const checkmarkHorizontalLength = 15 * checkmarkScale;
  const checkmarkVerticalLength = (cyCenter - paddingInner) * checkmarkScale;

  const checkmarkPath = useMemo(() => {
    return `M0,0 L${checkmarkHorizontalLength},0 L${checkmarkHorizontalLength},-${checkmarkVerticalLength}`;
  }, [checkmarkHorizontalLength, checkmarkVerticalLength]);

  const checkmarkPathLength = useMemo(() => {
    return checkmarkHorizontalLength + checkmarkVerticalLength;
  }, [checkmarkHorizontalLength, checkmarkVerticalLength]);

  const checkmarkRotation = 40;
  const checkmarkCenterX = checkmarkHorizontalLength / 2;
  const checkmarkCenterY = -checkmarkVerticalLength / 2;
  const rotationRad = (checkmarkRotation * Math.PI) / 180;
  const rotatedCenterX = checkmarkCenterX * Math.cos(rotationRad) - checkmarkCenterY * Math.sin(rotationRad);
  const rotatedCenterY = checkmarkCenterX * Math.sin(rotationRad) + checkmarkCenterY * Math.cos(rotationRad);
  const checkmarkTranslateX = cxCenter - rotatedCenterX;
  const checkmarkTranslateY = cyCenter - rotatedCenterY;

  // Calculate X icon dimensions
  const xIconSize = useMemo(() => {
    return 20 * checkmarkScale;
  }, [checkmarkScale]);

  const xIconPath = useMemo(() => {
    const halfSize = xIconSize / 2;
    return `M${-halfSize},${-halfSize} L${halfSize},${halfSize} M${halfSize},${-halfSize} L${-halfSize},${halfSize}`;
  }, [xIconSize]);

  const xIconPathLength = useMemo(() => {
    const diagonalLength = Math.sqrt(2 * Math.pow(xIconSize / 2, 2));
    return diagonalLength * 2;
  }, [xIconSize]);

  const xIconTranslateX = cxCenter;
  const xIconTranslateY = cyCenter;

  // Display text based on state
  const displayText = isProcessing ? waitingText : statusSuccess ? successText : errorText || successText;

  return (
    <div className="fixed z-[9999] bg-[rgba(187,187,187,0.8)] w-screen h-screen top-0 left-0 ">
      <div className="w-full h-full flex justify-center items-center">
        <div className="relative overflow-hidden  bg-white border border-gray-300 rounded-lg p-6 shadow-lg flex flex-col items-center justify-center min-w-[450px] max-w-[600px] min-h-[250px]">
          <div className="absolute flex justify-end px-3 top-3 right-0">
            <ButtonCloseIcon size={22} onClick={handleCloseLoading} />
          </div>
          <div className={cx("container-posting-success-icon")}>
            <div style={{ width: svgWidth, height: svgHeight }} className={cx("container-success-icon")}>
              {isProcessing ? (
                <div className={cx("svg-icon")}>
                  <svg xmlns="http://www.w3.org/2000/svg" width={svgWidth} height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
                    {renderSmallCircles2()}
                  </svg>
                </div>
              ) : (
                <div className="relative">
                  <div
                    className={`absolute bg-white rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10`}
                    style={{
                      width: `${svgWidth - (strokeWidth + paddingInner) * 2}px`, // Pass the variable directly to the style object
                      height: `${svgHeight - (strokeWidth + paddingInner) * 2}px`, // Pass the variable directly to the style object
                    }}
                  ></div>

                  <motion.div
                    // Tailwind classes for positioning and style (excluding translate)
                    className={clsx(`absolute rounded-full top-1/2 left-1/2 z-9 `, `${bgColors.light}`)}
                    style={{
                      width: `${svgWidth - (strokeWidth + paddingInner) * 2 + paddingInner * 2 + 6}px`, // Pass the variable directly to the style object
                      height: `${svgHeight - (strokeWidth + paddingInner) * 2 + paddingInner * 2 + 6}px`, // Pass the variable directly to the style object
                    }}
                    // Framer Motion initial state (0% scale)
                    initial={{ scale: 0, x: "-50%", y: "-50%" }}
                    // Framer Motion final/animated state (100% scale)
                    animate={{ scale: 1, x: "-50%", y: "-50%" }}
                    // Framer Motion duration/time settings
                    transition={{ duration: 1.0, ease: "easeOut" }}
                  ></motion.div>

                  <motion.div
                    // Tailwind classes for positioning and style (excluding translate)
                    className={clsx(`absolute rounded-full top-1/2 left-1/2 z-8`, `${bgColors.lighter}`)}
                    style={{
                      width: `${svgWidth - (strokeWidth + paddingInner) * 2 + paddingInner * 4}px`, // Pass the variable directly to the style object
                      height: `${svgHeight - (strokeWidth + paddingInner) * 2 + paddingInner * 4}px`, // Pass the variable directly to the style object
                    }}
                    // Framer Motion initial state (0% scale)
                    initial={{ scale: 0, x: "-50%", y: "-50%" }}
                    // Framer Motion final/animated state (100% scale)
                    animate={{ scale: 1, x: "-50%", y: "-50%" }}
                    // Framer Motion duration/time settings
                    transition={{ duration: 1.0, ease: "easeOut" }}
                  ></motion.div>
                  <div className="relative z-20">
                    <svg xmlns="http://www.w3.org/2000/svg" width={svgWidth} height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
                      {/* Circles animate around */}
                      {createCircleAround()}

                      {/* Circle path */}
                      <g transform={` rotate(90 ${cxCenter} ${cyCenter})`}>
                        <path
                          d={`M${paddingInner} ${cyCenter} a${radiusBigCircle - paddingInner},${radiusBigCircle - paddingInner} 0 1 1 0 1`}
                          fill="transparent"
                          stroke={iconColor}
                          strokeWidth={strokeWidth}
                          strokeDasharray={`${2 * Math.PI * (radiusBigCircle - paddingInner)}`}
                          strokeLinecap="round"
                        >
                          <animate
                            attributeName="stroke-dashoffset"
                            values={`${2 * Math.PI * (radiusBigCircle - paddingInner)}; ${1.5 * Math.PI * (radiusBigCircle - paddingInner)};
                                      ${0.02 * Math.PI * (radiusBigCircle - paddingInner)} ;0`}
                            keyTimes="0;0.35;0.8;1"
                            dur="1s"
                            begin="indefinite"
                            repeatCount={"1"}
                            calcMode="linear"
                            id="path-circle"
                            ref={pathCircleRef}
                          />
                        </path>
                      </g>

                      {/* Checkmark for success - always rendered, hidden via visibility/opacity/strokeDasharray */}
                      <g
                        transform={`translate(${checkmarkTranslateX},${checkmarkTranslateY}) rotate(${checkmarkRotation})`}
                        style={{ visibility: showCheckmark ? "visible" : "hidden" }}
                      >
                        <path
                          d={checkmarkPath}
                          fill="transparent"
                          stroke="green"
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray={`0 ${checkmarkPathLength}`}
                          opacity="0"
                        >
                          <animate
                            attributeType="XML"
                            attributeName="stroke-dasharray"
                            values={`0 ${checkmarkPathLength}; 0 ${checkmarkPathLength} ; ${checkmarkPathLength} 0`}
                            keyTimes="0;0.8;1"
                            dur="1.25s"
                            begin="indefinite"
                            repeatCount="1"
                            calcMode="linear"
                            fill="freeze"
                            ref={checkMarkRef}
                          />
                          <animate
                            attributeName="opacity"
                            values="0;0;1"
                            keyTimes="0;0.8;1"
                            dur="1.25s"
                            begin="indefinite"
                            repeatCount="1"
                            calcMode="linear"
                            fill="freeze"
                            ref={checkMarkOpacityRef}
                          />
                        </path>
                      </g>

                      {/* X icon for error - always rendered, hidden via visibility/opacity/strokeDasharray */}
                      <g transform={`translate(${xIconTranslateX},${xIconTranslateY})`} style={{ visibility: showXIcon ? "visible" : "hidden" }}>
                        <path
                          d={xIconPath}
                          fill="transparent"
                          stroke="red"
                          strokeWidth={strokeWidth}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray={`0 ${xIconPathLength}`}
                          opacity="0"
                        >
                          <animate
                            attributeType="XML"
                            attributeName="stroke-dasharray"
                            values={`0 ${xIconPathLength}; 0 ${xIconPathLength} ; ${xIconPathLength} 0`}
                            keyTimes="0;0.8;1"
                            dur="1.25s"
                            begin="indefinite"
                            repeatCount="1"
                            calcMode="linear"
                            fill="freeze"
                            ref={xMarkRef}
                          />
                          <animate
                            attributeName="opacity"
                            values="0;0;1"
                            keyTimes="0;0.8;1"
                            dur="1.25s"
                            begin="indefinite"
                            repeatCount="1"
                            calcMode="linear"
                            fill="freeze"
                            ref={xMarkOpacityRef}
                          />
                        </path>
                      </g>
                    </svg>
                  </div>
                </div>
              )}
            </div>
            {isProcessing ? (
              <div className={cx("waiting-icon-text")}>{waitingText}</div>
            ) : (
              <div className="flex gap-3 items-center justify-center flex-col">
                {/* For Content */}
                <div className={`flex justify-center px-2.5 mt-2.5 text-[20px] font-[500] ${statusSuccess ? "text-green-600" : "text-red-600"}`}>
                  {displayText}
                </div>

                <div className="flex justify-center px-2.5 text-[18px]">{messageText}</div>
                {/* For Button */}
                <div className={clsx("flex gap-3 items-center justify-center px-2.5 mt-3", `${buttonMargin}`)}>
                  {!statusSuccess && (
                    <ButtonCommon
                      variant="cancel"
                      // className={cx("btn-ok")}
                      onClick={handleCloseLoading}
                      data-tooltip-id="click-to-close"
                    >
                      <Tooltip id="click-to-close">Click to close</Tooltip>
                      Close
                    </ButtonCommon>
                  )}
                  {isNewButton && statusSuccess && (
                    <ButtonCommon variant="info" onClick={newButtonOnClick}>
                      {newButtonText}
                    </ButtonCommon>
                  )}
                </div>
              </div>
            )}
          </div>
          {isAutoNavigate && isProcessing === false && statusSuccess === true && (
            <div className="absolute bottom-0 flex flex-col w-full ">
              <div className="text-gray-400 flex justify-center">Redirect after {navigateDelaySeconds} seconds</div>
              <motion.div
                className=" w-full h-1.5 bg-[linear-gradient(to_right,rgb(218,_34,_255)_0%,rgb(151,_51,_238)_51%,rgb(218,_34,_255)_100%)]"
                // Set the transform origin to the left side (x=0)
                style={{ originX: 0 }}
                // Framer Motion initial state: scaleX (width) is 0
                initial={{ scaleX: 0 }}
                // Framer Motion final state: scaleX (width) is 1 (100%)
                animate={{ scaleX: 1 }}
                // Framer Motion duration/time settings (use seconds)
                transition={{ duration: navigateDelaySeconds, ease: "easeOut" }}
              ></motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// go to https://www.nan.fyi/svg-paths for test
async function sleeper(timeInSecond: number) {
  const miliseconds = timeInSecond * 1000;
  return await new Promise((resolve) => setTimeout(resolve, miliseconds));
}
