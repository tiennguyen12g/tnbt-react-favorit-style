import React, { useEffect, useState, useRef, type SetStateAction } from "react";
import styles from "./SuccessProcessing.module.scss";
import classNames from "classnames/bind";
const cx = classNames.bind(styles);
import { Tooltip } from "react-tooltip";
import 'react-tooltip/dist/react-tooltip.css'
interface SuccessProcessingProps {

    // action when success
    statusSuccess: boolean;
    setStatusSuccess: React.Dispatch<SetStateAction<boolean>>;
  
    // Action open and close loading
    setShowLoading?: React.Dispatch<SetStateAction<boolean>>;
    setStateClose: React.Dispatch<SetStateAction<boolean>>; // This action will close loading
  
    //  funcion update data in main
    updateData?: () => void;
  
    // Text
    successText: string; // this text shows when the results come.
    waitingText: string; // This text show when the function running.
}
export function SuccessProcessing({ 
  statusSuccess, 
  setStateClose, 
  setStatusSuccess, 
  // newArrayGroupWallet,
  successText = "Success!" , 
  waitingText = "Posting . . ." ,
  updateData,
}: SuccessProcessingProps) {

  const [isSuccess, setIsSuccess] = useState(false);
  const svgWidth = 100;
  const svgHeight = 100;
  const cxCenter = svgWidth / 2;
  const cyCenter = svgWidth / 2;
  const radiusBigCircle = svgWidth / 2;
  const paddingInner = 20;
  const numberPoints = 7;
  const duration = 2;
  const radius = 3;
  const valuSizes = "1;2.5;6;8;6;2.5;1"; //"2;5;12;16;12;5;2"
  const keyTimeValue = "0;0.2;0.4;0.5;0.6;0.8;1";
  const color2 =
    "rgb(59, 75, 75); rgb(50, 106, 107); rgb(30, 178, 179);rgb(24, 199, 201); rgb(30, 178, 179); rgb(50, 106, 107);rgb(59, 75, 75)";
  const color3 =
    "rgb(245, 151, 28); rgb(255, 165, 92); rgb(248, 203, 145);rgb(255, 187, 252); rgb(248, 133, 233); rgb(253, 76, 238);rgb(253, 92, 159)";
  const renderSmallCircles2 = () => {
    const smallCircles = Array.from({ length: numberPoints }, (_, i) => i).map(
      (_, i) => {
        const beginTime = -i * 0.2;
        return (
          <circle
            id="small-circle"
            cx={10}
            cy={svgHeight / 2}
            r={radius}
            fill="orange"
            key={i}
          >
            <animateMotion
              begin={beginTime}
              dur={duration}
              repeatCount="indefinite"
              keyPoints="0;0.1;0.5;0.9;1"
              keyTimes="0;0.2;0.5;0.8;1"
              path={`M0,0 a${radiusBigCircle - 10},${
                radiusBigCircle - 10
              } 0 1,1 0,1`}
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
            <animate
              attributeName="fill"
              dur={duration}
              repeatCount="indefinite"
              values={color3}
              keyTimes="0;0.2;0.4;0.5;0.6;0.8;1"
              calcMode="ease-in-out"
            />
          </circle>
        );
      }
    );
    return <g>{smallCircles}</g>;
  };
  useEffect(() =>{
    setIsSuccess(statusSuccess);
  },[statusSuccess]);

  const handleSwitchMode = () => {
    setIsSuccess(!isSuccess);
  };

  // We use "ref" to control when the animation start. You have to set begin="indefinite" in svg
  // If begin="0". It means the animation will run when the SVG DOM was create
  const pathCircleRef = useRef<SVGAnimateElement | null>(null);
  const checkMarkRef = useRef<SVGAnimateElement | null>(null);
  const checkMarkOpacityRef = useRef<SVGAnimateElement | null>(null);
  const circleAppearAroundRef1 = useRef<SVGAnimateElement | null>(null);
  const circleAppearAroundRef2 = useRef<SVGAnimateElement | null>(null);
  const circleSmallRefs = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));
  const circleBigRefs = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));
  const circleSmallMotions = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));
  const circleBigMotions = useRef<(SVGAnimateElement | null)[]>(Array.from({ length: 8 }, () => null));
  useEffect(() => {
    // Use the ref to access the <animate> element and trigger the animation
    if (
      pathCircleRef.current &&
      isSuccess &&
      checkMarkRef.current &&
      checkMarkOpacityRef.current &&
      circleAppearAroundRef1.current &&
      circleAppearAroundRef2.current &&
      circleSmallRefs.current &&
      circleBigRefs.current &&
      circleSmallMotions.current &&
      circleBigMotions.current
    ) {
      pathCircleRef.current.beginElement();
      checkMarkRef.current.beginElement();
      checkMarkOpacityRef.current.beginElement();
      circleAppearAroundRef1.current.beginElement();
      circleAppearAroundRef2.current.beginElement();

      Array.from({ length: 8 }).forEach((_, index: number) => {
        circleSmallRefs.current[index]?.beginElement();
        circleBigRefs.current[index]?.beginElement();
        circleSmallMotions.current[index]?.beginElement();
        circleBigMotions.current[index]?.beginElement();
      })
    }
  }, [isSuccess]);
  const pi = Math.PI;
  function createCircleAround() {
    // Calculate the coordinate point
    const arrayCoordinate = Array.from({ length: 8 }, (_, i) => i).map(
      (_, index) => {
        const angle = (45 * index * pi) / 180; // Convert degrees to radians
        const xGo = radiusBigCircle * Math.sin(angle);
        const yGo = radiusBigCircle * Math.cos(angle);
        let coordinate = { x: 0, y: 0 };
        if (angle === 0) {
          coordinate = { x: 0, y: cyCenter };
        } else if (angle === pi / 4) {
          coordinate = { x: cxCenter - xGo, y: cyCenter - yGo };
        } else if (angle === pi / 2) {
          coordinate = { x: xGo, y: yGo };
        } else if (angle > pi / 2 && angle < pi) {
          const newY = cyCenter + yGo;
          coordinate = { x: xGo + cxCenter, y: newY };
        } else if (angle === pi) {
          coordinate = { x: cxCenter * 2, y: cyCenter };
        } else if (angle > pi && angle < pi * 1.5) {
          coordinate = { x: cxCenter - xGo, y: cyCenter - yGo };
        } else if (angle === 1.5 * pi) {
          coordinate = { x: -xGo, y: 2 * cyCenter };
        } else {
          coordinate = { x: cxCenter + xGo, y: yGo + cyCenter };
        }
        return coordinate;
      }
    );
    const colors = ['#FF6633', '#FFB399', '#FF33FF', '#FFFF99', '#00B3E6', '#E6B333', '#3366E6', '#999966']
    const pointSmall = Array.from({ length: 8 }, (_, i) => i).map((_, index) => {
      const coordinateGo = arrayCoordinate[index];
      const x = coordinateGo.x;
      const y = coordinateGo.y;
      return (
        <React.Fragment key={`small${index}`}>
          <circle
            cx={cxCenter}
            cy={cyCenter}
            r={2.8}
            fill="transparent"
            key={`smallCircle${index}`}
          >
            {/* Make the circle move following the path */}
            <animateMotion
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              path={`M${cxCenter},${cyCenter} L${x},${y}`}
              ref={(el: any )=> circleSmallMotions.current[index] = el}
            />
            {/* I try to use opacity but it is not work, so I use "fill" attribute */}
             <animate
              attributeName="fill"
              values="transparent;transparent;green; transparent" // Adjust these values for the desired motion
              // values="green;green;green; green"
              keyTimes="0;0.8;0.81;1" // keyTimes value from 0-1;
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              calcMode="linear"
              ref={(el: any )=> circleSmallRefs.current[index] = el}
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
          <circle
            cx={cxCenter}
            cy={cyCenter}
            r={3.4}
            // fill="green"
            fill="transparent"
            key={`bigCircle${index}`}
            id={`bigCircle${index}`}
          >
            {/* Make the circle move following the path */}
            <animateMotion
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              path={`M${cxCenter},${cyCenter} L${x},${y}`}
              ref={(el: any )=> circleBigMotions.current[index] = el}
            />
            {/* I try to use opacity but it is not work, so I use "fill" attribute */}
            <animate
              attributeName="fill"
              values="transparent;transparent;green; transparent" // Adjust these values for the desired motion
              // values="green;green;green; green"
              keyTimes="0;0.8;0.81;1"
              dur="1.25s"
              begin="indefinite"
              repeatCount="1"
              calcMode="linear"
              ref={(el: any )=> circleBigRefs.current[index] = el}
            />
          </circle>
        </React.Fragment>
      );
    });
    return (
      <>
        {/* Group circle-1 full opacity = 1 */}
        <g transform={`translate(-50,-50)`}>
          <animate
            attributeName="opacity"
            values= {`0;0  ;1  ;0.25;0`} // Adjust these values for the desired motion
            keyTimes="0;0.6;0.8;0.81;1"
            dur="1.25s"
            // begin="0"
            begin="indefinite"
            repeatCount="1"
            calcMode="linear"
            ref={circleAppearAroundRef1}
          />
          {pointSmall}
        </g>
       
        {/* Group circle-2 has lower opacity = 0.25 */}
        <g transform={`translate(-25,-65) rotate(22.5 ${cxCenter} ${cyCenter})`}>
          <animate
            attributeName="opacity"
            values= {`0; 0  ; 1   ; 0.25; 0`} // Adjust these values for the desired motion
            keyTimes="0; 0.8; 0.81; 0.99; 1"
            dur="1.25s"
            // begin="0"
            begin="indefinite"
            repeatCount="1"
            calcMode="linear"
            ref={circleAppearAroundRef2}
          />
          {pointBig}
        </g>
      </>
    )
  }

  const handleCloseLoading = () =>{
    setStatusSuccess(false)
    setStateClose(false);
    if(updateData){
      updateData();
    }
  }
  return (
    <div className={cx("wrap-posting-success-icon")}>
      <div className={cx("container-posting-success-icon")}>
        <div
          style={{ width: svgWidth, height: svgHeight }}
          className={cx("container-success-icon")}
        >
          {!isSuccess ? (
            <div className={cx("svg-icon")}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={svgWidth}
                height={svgHeight}
              >
                {renderSmallCircles2()}
              </svg>
            </div>
          ) : (
            <div className={cx("check-mark-custom")}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={svgWidth}
                height={svgHeight}
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              >
                {/* Some small circle animate around big circle */}
                {createCircleAround()}
                {/* Circle */}
                <g transform={` rotate(90 ${cxCenter} ${cyCenter})`} >
                  <path
                    d={`M${paddingInner} ${cyCenter} a${radiusBigCircle - paddingInner},${
                      radiusBigCircle - paddingInner
                    } 0 1 1 0 1`}
                    fill="transparent"
                    stroke="green"
                    strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * (radiusBigCircle - paddingInner)}`}
                    strokeLinecap="round"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values={`${2 * Math.PI * (radiusBigCircle - paddingInner)}; ${
                        1.5 * Math.PI * (radiusBigCircle - paddingInner)
                      };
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

                {/* Draw check-mark */}
                <g transform={` translate(22,35) rotate(40 ${cxCenter} ${cyCenter})`}>
                  <path
                    d={`M0,${cyCenter} L15,${cyCenter} L15,${paddingInner}`}
                    fill="transparent"
                    stroke="green"
                    strokeWidth="4"
                    strokeLinecap="round"
                  >
                    <animate
                      attributeType="XML"
                      attributeName="stroke-dasharray"
                      values={`0 45; 0 45 ; 50 0`} // Adjust these values for the desired motion
                      keyTimes="0;0.8;1"
                      dur="1.25s"
                      begin={"indefinite"}
                      repeatCount="1"
                      calcMode="linear"
                      fill="freeze"
                      ref={checkMarkRef}
                    />
                    <animate
                      attributeName="opacity"
                      values={`0 1; 0 1 ; 1 0`} // Adjust these values for the desired motion
                      keyTimes="0;0.99;1"
                      dur="1s"
                      begin={"indefinite"}
                      repeatCount="1"
                      calcMode="linear"
                      ref={checkMarkOpacityRef}
                    />
                  </path>
                </g>
              </svg>
            </div>
          )}
        </div>
        {!isSuccess ? (
          <div className={cx("waiting-icon-text")}>{waitingText}</div>
        ) : (
          <button
            id="switchMode"
            className={cx("btn-ok")}
            onClick={handleCloseLoading}
            data-tooltip-id="click-to-close"
          >
            <Tooltip id="click-to-close">Click to close</Tooltip>
            {successText}
          </button>
        )}
      </div>
    </div>
  );
}

// go to https://www.nan.fyi/svg-paths for test