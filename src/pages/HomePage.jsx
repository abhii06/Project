import { useState, Suspense, useEffect } from "react";
import { CircularProgress, Container, IconButton, Stack } from "@mui/material";
import SnackbarDefault from "../components/UI/SnackbarDefault.jsx";
import AvatarCanvas from "../components/AvatarCanvas.jsx";
import { useConversationManager } from "../context/ConversationContext.jsx";
import { Home } from "@mui/icons-material";
import { stopVoice } from "../services/textToSpeechService.js";
import DynamicDrawer from "../components/DynamicDrawer.jsx";

export default function HomePage() {
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const {
    isSmallUI,
    setIsSmallUI,
    resetRequestId,
    setState,
    setDestinationId,
    setIsContinuousListening,
    setCurrentFlowStates,
    setFlowId,
    aiResponse,
    audioRef,
    // stopAudio,
    stopRecording,
  } = useConversationManager();
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };

  useEffect(() => {
    setFlowId(10);
    setIsContinuousListening(true);
    setDestinationId(null);
    stopVoice();
    setState("idle");
    setIsSmallUI(false);
    resetRequestId();
    setCurrentFlowStates(null);
  }, []);

  const handleClickHome = () => {
    setFlowId(10);
    setState("idle");
    setIsSmallUI(false);
    // stopAudio();
    stopVoice();
    stopRecording();
    setDestinationId(null);
    setIsContinuousListening(true);
  };

  useEffect(() => {
    console.log("aiResponse", aiResponse);
  }, [aiResponse]);

  return (
    <Container
      id="homeContainer"
      maxWidth={"100%"}
     sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          backgroundColor: "#FFE79B", // updated background color
          flexGrow: 1,
          height: "100dvh",
          width: "100%",
          position: "relative",
          // background: `url(${themes.default.custom.canvasBackgroundImage}) center center/cover`,
        }}

      disableGutters
    >
      <audio ref={audioRef} hidden />
      <Stack width={"100%"}>
        {isSmallUI && (
          <IconButton
            size="large"
            sx={{
              position: "absolute",
              top: 24,
              right: 24,
              zIndex: 9999,
              background: "linear-gradient(90deg,#ff8a00,#ff3b30)",
              borderRadius: 2,
            }}
            onClick={handleClickHome}
          >
            <Home sx={{ color: "#ffffff" }} />
          </IconButton>
        )}

        <Stack
          position={"absolute"}
          bottom={0}
          right={0}
          width={"100vw"}
          height={"100dvh"}
          p={0}
          sx={{ transition: "all 0.3s ease-in-out" }}
        >
          <Suspense fallback={<CircularProgress />}>
            <AvatarCanvas />
          </Suspense>
        </Stack>
        <DynamicDrawer />
      </Stack>
      <SnackbarDefault
        open={openSnackbar}
        close={handleCloseSnackbar}
        snackbarMessage={snackbarMessage}
        autoHideDuration={6000}
        severity="success"
      />
    </Container>
  );
}
