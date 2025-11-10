import { Grow, IconButton, Stack, Typography } from "@mui/material";
import { controlPanelBgVideo, speakingAnimation } from "../assets/assets";
import { useConversationManager } from "../context/ConversationContext";
import { stopVoice } from "../services/textToSpeechService";
import AnimatedMicButton from "./mic/MicAnimation";
import styled from "@emotion/styled";
import { Close } from "@mui/icons-material";
import Lottie from "lottie-react";
import MicProcessing from "./mic/MicProcessing";

export default function ControlPanel() {
  const {
    state,
    userCall,
    stopRecording,
    setIsAudioPlaying,
    setState,
    // stopAudio,
  } = useConversationManager();

  const CloseButton = styled(IconButton)(({ theme }) => ({
    width: 56,
    height: 56,
    position: "absolute",
    right: -80,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(4px)",
    marginLeft: theme.spacing(6),
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.3)",
      transform: "scale(1.05)",
    },
    "& .MuiSvgIcon-root": {
      color: "white",
      fontSize: "2rem",
    },
    transition: "all 0.2s ease-in-out",
  }));

  const handleStartConversation = () => {
    if (state === "idle") {
      stopVoice();
      userCall();
      console.log("mic clicked");
    }
    return;
  };
  const handleStopConversation = () => {
    if (state === "recording") stopRecording();
    // stopAudio();
    setIsAudioPlaying(false);
    stopVoice();
    setState("idle");
  };

  return (
    <Stack
      gap={1}
      height={"7rem"}
      p={1}
      borderRadius={5}
      alignItems={"center"}
      justifyContent={"center"}
      sx={{
        background: "linear-gradient(90deg,#ff9a2b,#ff5042)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {state === "recording" ? (
        <Grow key="recording" in={state === "recording"} timeout={500}>
          <Typography color="white" zIndex={1} variant="body1">
            "HeyAlpha is Listening..."
          </Typography>
        </Grow>
      ) : state === "processing" ? (
        <Grow key="processing" in={state === "processing"} timeout={500}>
          <Typography color="white" zIndex={1} variant="body1">
            "HeyAlpha is Processing..."
          </Typography>
        </Grow>
      ) : state === "speaking" ? (
        <Grow key="speaking" in={state === "speaking"} timeout={500}>
          <Typography color="white" zIndex={1} variant="body1">
            "HeyAlpha is Speaking..."
          </Typography>
        </Grow>
      ) : (
        <Grow key="idle" in={true} timeout={500}>
          <Typography color="white" zIndex={1} variant="body1">
            "Press the mic to start talking"
          </Typography>
        </Grow>
      )}
      <Stack
        direction={"row"}
        alignItems={"center"}
        zIndex={1}
        position={"relative"}
      >
        {state === "processing" ? (
          <MicProcessing />
        ) : state === "speaking" ? (
          <Lottie
            animationData={speakingAnimation}
            loop={true}
            style={{
              width: "15rem",
              height: 64,
              // display: state === "speaking" ? "block" : "none",
              marginLeft: 20,
            }}
          />
        ) : (
          <AnimatedMicButton onClick={handleStartConversation} />
        )}
        <Grow in={state !== "idle"} key={state !== "idle"} timeout={500}>
          <CloseButton onClick={handleStopConversation}>
            <Close color="black" />
          </CloseButton>
        </Grow>
      </Stack>
    </Stack>
  );
}
