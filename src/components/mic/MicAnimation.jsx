// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   keyframes,
//   styled,
//   CircularProgress,
//   Grow,
// } from "@mui/material";
// import MicIcon from "@mui/icons-material/Mic";
// import VolumeUpIcon from "@mui/icons-material/VolumeUp";
// import { useConversationManager } from "../../context/ConversationContext";

// // Keyframes for pulse animations
// const pulseAnimation = keyframes`
//   0% {
//     transform: scale(1);
//     opacity: 0.7;
//   }
//   50% {
//     transform: scale(1.1);
//     opacity: 0.5;
//   }
//   100% {
//     transform: scale(1.2);
//     opacity: 0;
//   }
// `;

// const pingAnimation = keyframes`
//   75%, 100% {
//     transform: scale(1.3);
//     opacity: 0;
//   }
// `;

// const MicButtonContainer = styled(Box)({
//   position: "relative",
//   width: 64,
//   height: 64,
//   "@media (max-width: 349px) and (max-height: 699px)": {
//     width: 64,
//     height: 64,
//   },
// });

// const PulseRing = styled(Box, {
//   shouldForwardProp: (prop) => prop !== "state" && prop !== "delay",
// })(({ state, delay = 0 }) => ({
//   position: "absolute",
//   inset: 0,
//   borderRadius: "50%",
//   animation:
//     state === "recording"
//       ? `${pingAnimation} 1s cubic-bezier(0, 0, 0.2, 1) infinite`
//       : state === "speaking"
//       ? `${pulseAnimation} 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite`
//       : "none",
//   animationDelay: `${delay}s`,
//   background:
//     state === "recording"
//       ? "linear-gradient(135deg, #bbdefb 0%, #81d4fa 100%)"
//       : "linear-gradient(135deg, #c8e6c9 0%, #a5d6a7 100%)",
// }));

// const MainButton = styled(Button, {
//   shouldForwardProp: (prop) => prop !== "state",
// })(({ state }) => ({
//   position: "relative",
//   width: 64,
//   height: 64,
//   borderRadius: "50%",
//   minWidth: "unset",
//   padding: 0,
//   transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//   background:
//     state === "idle"
//       ? "linear-gradient(135deg, #bbdefb 0%, #81d4fa 100%)"
//       : state === "recording"
//       ? "linear-gradient(135deg, #90caf9 0%, #64b5f6 100%)"
//       : "linear-gradient(135deg, #a5d6a7 0%, #81c784 100%)",
//   boxShadow:
//     state !== "idle"
//       ? "0 8px 16px rgba(0,0,0,0.15)"
//       : "0 2px 8px rgba(0,0,0,0.1)",
//   // "&:hover": {
//   //   background:
//   //     state === "idle"
//   //       ? "linear-gradient(135deg, #90caf9 0%, #64b5f6 100%)"
//   //       : state === "recording"
//   //       ? "linear-gradient(135deg, #90caf9 0%, #64b5f6 100%)"
//   //       : "linear-gradient(135deg, #81c784 0%, #66bb6a 100%)",
//   //   transform: "scale(1.02)",
//   // },
//   "@media (max-width: 349px) and (max-height: 699px)": {
//     width: 64,
//     height: 64,
//   },
// }));

// const InnerCircle = styled(Box, {
//   shouldForwardProp: (prop) => prop !== "state",
// })(({ state }) => ({
//   position: "absolute",
//   inset: "16px",
//   borderRadius: "50%",
//   transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//   background:
//     state === "idle"
//       ? "linear-gradient(135deg, #90caf9 0%, #64b5f6 100%)"
//       : state === "recording"
//       ? "linear-gradient(135deg, #64b5f6 0%, #42a5f5 100%)"
//       : "linear-gradient(135deg, #98d1ffff 0%, #61a6dfff 100%)",
//   "@media (max-width: 349px) and (max-height: 699px)": {
//     inset: "12px",
//   },
// }));

// const CoreCircle = styled(Box, {
//   shouldForwardProp: (prop) => prop !== "state",
// })(({ state }) => ({
//   position: "absolute",
//   inset: "16px",
//   borderRadius: "50%",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//   background:
//     state === "idle"
//       ? "linear-gradient(135deg, #42a5f5 0%, #2196f3 100%)"
//       : state === "recording"
//       ? "linear-gradient(135deg, #2196f3 0%, #1976d2 100%)"
//       : "linear-gradient(135deg, #66bb6a 0%, #4caf50 100%)",
//   "@media (max-width: 349px) and (max-height: 699px)": {
//     inset: "12px",
//   },
// }));

// const IconWrapper = styled(Box, {
//   shouldForwardProp: (prop) => prop !== "state",
// })(({ state }) => ({
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//   transform: state === "recording" ? "scale(1.1)" : "scale(1)",
//   filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
// }));

// const AnimatedMicButton = ({ onClick }) => {
//   const { state } = useConversationManager(); // 'idle', 'recording', 'speaking'

//   // const handleStateChange = (newState) => {
//   //   setState(newState);
//   // };

//   // const handleMainButtonClick = () => {
//   //   if (state === "idle") handleStateChange("recording");
//   //   else if (state === "recording") handleStateChange("speaking");
//   //   else handleStateChange("idle");
//   // };

//   return (
//     <Grow in={true} timeout={500}>
//       <MicButtonContainer>
//         {/* Pulse rings for recording state */}
//         {state === "recording" && (
//           <>
//             <PulseRing state="recording" delay={0} />
//             <PulseRing state="recording" delay={0.5} />
//           </>
//         )}

//         {/* Pulse rings for speaking state */}
//         {state === "speaking" && (
//           <>
//             <PulseRing state="speaking" delay={0} />
//             <PulseRing state="speaking" delay={0.5} />
//             <PulseRing state="speaking" delay={0.6} />
//           </>
//         )}

//         {/* Main button with concentric circles */}
//         <MainButton state={state} onClick={onClick}>
//           {/* Inner circle */}0 {/* Core circle */}
//           <InnerCircle>
//             <CoreCircle state={state}>
//               {/* Icon */}
//               <IconWrapper state={state}>
//                 {state === "speaking" ? (
//                   <VolumeUpIcon
//                     sx={{
//                       fontSize: "2rem",
//                       color: "white",
//                       "@media (max-width: 349px) and (max-height: 699px)": {
//                         fontSize: "1.5rem",
//                       },
//                     }}
//                   />
//                 ) : state === "processing" ? (
//                   <CircularProgress sx={{ color: "white" }} />
//                 ) : (
//                   <MicIcon
//                     sx={{
//                       fontSize: "1.2rem",
//                       color: "white",
//                       "@media (max-width: 349px) and (max-height: 699px)": {
//                         fontSize: "1.5rem",
//                       },
//                     }}
//                   />
//                 )}
//               </IconWrapper>
//             </CoreCircle>
//           </InnerCircle>
//         </MainButton>
//       </MicButtonContainer>
//     </Grow>
//   );
// };

// export default AnimatedMicButton;

import React from "react";
import {
  Box,
  Button,
  keyframes,
  styled,
  CircularProgress,
  Grow,
} from "@mui/material";
import MicIcon from "@mui/icons-material/Mic";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import { useConversationManager } from "../../context/ConversationContext";

// Keyframes
const pulseAnimation = keyframes`
  0% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.1); opacity: 0.5; }
  100% { transform: scale(1.2); opacity: 0; }
`;
const pingAnimation = keyframes`
  75%, 100% { transform: scale(1.3); opacity: 0; }
`;

/** Utility: converts a base pixel size to a proportional inset */
const inset = (size) => `${size * 0.25}px`; // was 16px when size=64

const MicButtonContainer = styled(Box)(({ size }) => ({
  position: "relative",
  width: size,
  height: size,
}));

const PulseRing = styled(Box, {
  shouldForwardProp: (prop) =>
    prop !== "state" && prop !== "delay" && prop !== "size",
})(({ state, delay = 0, size }) => ({
  position: "absolute",
  inset: 0,
  borderRadius: "50%",
  animation:
    state === "recording"
      ? `${pingAnimation} 1s cubic-bezier(0, 0, 0.2, 1) infinite`
      : state === "speaking"
      ? `${pulseAnimation} 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite`
      : "none",
  animationDelay: `${delay}s`,
  background:
    state === "recording"
      ? "linear-gradient(135deg, #bbdefb 0%, #81d4fa 100%)"
      : "linear-gradient(135deg, #c8e6c9 0%, #a5d6a7 100%)",
  width: size,
  height: size,
}));

const MainButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "state" && prop !== "size",
})(({ state, size }) => ({
  position: "relative",
  width: size,
  height: size,
  borderRadius: "50%",
  minWidth: "unset",
  padding: 0,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  background: 
  state === "idle"
    ? "linear-gradient(135deg, #ED1E24 0%, #b71c1c 100%)"
    : state === "recording"
    ? "linear-gradient(135deg, #ED1E24 0%, #c21807 100%)"
    : "linear-gradient(135deg, #ED1E24 0%, #d32f2f 100%)",

  boxShadow:
    state !== "idle"
      ? "0 8px 16px rgba(0,0,0,0.15)"
      : "0 2px 8px rgba(0,0,0,0.1)",
}));

const InnerCircle = styled(Box, {
  shouldForwardProp: (prop) => prop !== "state" && prop !== "size",
})(({ state, size }) => ({
  position: "absolute",
  inset: inset(size),
  borderRadius: "50%",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  background: 
  state === "idle"
    ? "linear-gradient(135deg, #ED1E24 0%, #b71c1c 100%)"
    : state === "recording"
    ? "linear-gradient(135deg, #ED1E24 0%, #c21807 100%)"
    : "linear-gradient(135deg, #ED1E24 0%, #d32f2f 100%)",

}));

const CoreCircle = styled(Box, {
  shouldForwardProp: (prop) => prop !== "state" && prop !== "size",
})(({ state, size }) => ({
  position: "absolute",
  inset: inset(size),
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  background:
    state === "idle"
      ? "linear-gradient(135deg, #42a5f5 0%, #2196f3 100%)"
      : state === "recording"
      ? "linear-gradient(135deg, #2196f3 0%, #1976d2 100%)"
      : "linear-gradient(135deg, #66bb6a 0%, #4caf50 100%)",
}));

const IconWrapper = styled(Box)(({ state }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  transform: state === "recording" ? "scale(1.1)" : "scale(1)",
  filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))",
}));

/**
 * AnimatedMicButton
 * @param {number} size - overall diameter in px (default 64)
 */
const AnimatedMicButton = ({ onClick = () => {}, size = 74 }) => {
  const { state } = useConversationManager(); // 'idle', 'recording', 'speaking', 'processing'

  const iconSize = size * 0.50; // scale icons relative to button size

  return (
    <Grow in timeout={500}>
      <MicButtonContainer size={size}>
        {state === "recording" && (
          <>
            <PulseRing state="recording" delay={0} size={size} />
            <PulseRing state="recording" delay={0.5} size={size} />
          </>
        )}
        {state === "speaking" && (
          <>
            <PulseRing state="speaking" delay={0} size={size} />
            <PulseRing state="speaking" delay={0.5} size={size} />
            <PulseRing state="speaking" delay={0.6} size={size} />
          </>
        )}

        <MainButton state={state} size={size} onClick={onClick}>
          <InnerCircle state={state} size={size}>
            <CoreCircle state={state} size={size}>
              <IconWrapper state={state}>
                {state === "speaking" ? (
                  <VolumeUpIcon sx={{ fontSize: iconSize, color: "white" }} />
                ) : state === "processing" ? (
                  <CircularProgress size={iconSize} sx={{ color: "white" }} />
                ) : (
                  <MicIcon sx={{ fontSize: iconSize, color: "white" }} />
                )}
              </IconWrapper>
            </CoreCircle>
          </InnerCircle>
        </MainButton>
      </MicButtonContainer>
    </Grow>
  );
};

export default AnimatedMicButton;
