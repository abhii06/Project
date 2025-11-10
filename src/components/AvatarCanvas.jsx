import React, { Suspense, useEffect, useState } from "react";
import {
  CircularProgress,
  Container,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { Close, MicOutlined } from "@mui/icons-material";
import Lottie from "lottie-react";
import { ProcessingAnimation, SpeakingAnimation } from "../assets/assets.jsx";
import { Canvas } from "@react-three/fiber";
import { useNavigate } from "react-router-dom";
import { useConversationManager } from "../context/ConversationContext.jsx";
import { stopVoice } from "../services/textToSpeechService.js";
//import {io} from 'socket.io-client';
import { Experience } from "./Experience.jsx";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import AnimatedMicButton from "./mic/MicAnimation.jsx";
import QueryBubble from "./UI/QueryBubble.jsx";
import bikanervalaLogo from "../assets/bikanevala/bikanervala-logo.png";
import adaniLogo from "../assets/adani/adaniOne.png"

import adaniWine from "../assets/adani/adaniWine.png"

function AvatarCanvas({ chatUI = true }) {
  const theme = useTheme();

  const {
    userCall,
    setState,
    state,
    socketManager,
    isSmallUI,
    setIsSmallUI,
    flowId,
    setFlowId,
    setIsAudioPlaying,
    stopRecording,
    handleSend,
  } = useConversationManager();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [location, setLocation] = useState("27.000 28.000");
  const token = useSelector((state) => state.auth.token);
  const [language, setLanguage] = useState(i18n.language);
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  const handleChange = (event) => {
    setLanguage(event.target.value);
    changeLanguage(event.target.value);
    console.log("language", event.target.value);
  };

  const socketpath = "/discovery/api/socket.io";
  const extraHeader = {
    token: token,
    location: location,
    //location: `28.5108461 77.3796415`,
  };

  useEffect(() => {
    if (location) {
      socketManager(socketpath, extraHeader);
    }
    return () => {
      console.log("Cleaning up resources");
      // Disconnect socket on unmount
      // Stop speech recognition
      // socketDisconnect();
    };
  }, []);

  useEffect(() => {
    if (flowId === 10 && location) {
      socketManager(socketpath, extraHeader);
    }
  }, [flowId]);

  const handleButtonClick = () => {
    if (state === "idle") {
      stopVoice();
      userCall();
    }
    // browserTTS("Hi, Welcome to project isaac.");
    return;
  };

  const handleStopConversation = () => {
    stopRecording();
    setIsAudioPlaying(false);
    stopVoice();
    setState("idle");
  };

  const bookAppointmentHandler = () => {
    handleSend("I want to book an appointment");
  };

  const cta = [
    {
      label: "Want to Buy Drinks?",
      onClick: () => handleSend("Hi, How are you?"),
      icon: adaniWine,
    },
    // {
    //   label: "Button Two",
    //   onClick: () => handleSend("How can you help me?"),
    //   icon: southIndianFoodIcon,
    // },
  ];

  const btnAnimationStyle = {
    width: isSmallUI ? 24 : 44,
    height: isSmallUI ? 24 : 44,
    color: "white",
    transition: "all 0.3s ease-in-out",
  };

  const btnStyle = {
    background: theme.palette.background.default,
    borderRadius: 16,
    minWidth: 180,
    minHeight: 180,
    width: "100%",
    border: "none",
    borderTop: `2px solid #ffffff70`,
    borderLeft: `2px solid #ffffff70`,
    padding: 16,
    position: "relative",
    overflow: "hidden",
  };

  const Btn = ({ icon, label, value, onClick }) => {
    return (
      <button
        onClick={onClick}
        style={{
          position: "relative",
          width: "230px",
          height: "230px",
          border: "none",
          borderRadius: 24,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          overflow: "visible",
          backgroundColor: "red",
        }}
>

    
      

        <Stack gap={1.5} style={{ zIndex: 2 }}>
          <img
            src={icon}
            alt={label}
            style={{
              width: 120,
              height: 120,
              margin: "auto",
              filter: "brightness(0) invert(1)",
            }}
          />
          <Typography
            variant="body1"
            fontSize={20}
            fontWeight={600}
            lineHeight={1.2}
            style={{ color: "white", textAlign: "center" }}
          >
            {label}
          </Typography>
          {value && (
            <div
              style={{
                background: "rgba(255,255,255,0.2)",
                padding: "2px 8px",
                borderRadius: "8px",
                color: "white",
                fontSize: "14px",
                fontWeight: "600",
                marginTop: "5px",
                textAlign: "center",
              }}
            >
              {value}
            </div>
          )}
        </Stack>
      </button>
    );
  };

  return (
    <Stack
      // width={"100vw"}
      justifyContent={"space-between"}
      height={isSmallUI ? "50%" : "100%"}
      position={"relative"}
      overflow={"hidden"}
      sx={{ transition: "all 0.3s ease-in-out" }}
    >
      {/* Theme Select dropdown */}
      <Stack
        top={3}
        right={3}
        zIndex={10}
        p={2}
        direction={"row"}
        justifyContent={"space-between"}
      >
        <Stack
          // position={"absolute"}
          // top={0}
          // left={3}
          zIndex={10}
          p={2}
          direction={"row"}
          justifyContent={"space-between"}
        >
          <img
            src={adaniLogo}
            alt="Adani one logo"
            style={{ width: 180, height: 140 }}
          />
        </Stack>
      </Stack>

      <Stack mb={16} position={"relative"} flex={1} sx={{ zIndex: 10 }}>
        <QueryBubble />
      </Stack>

      {/* Avatar Canvas */}
      {/* <Container
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
          position: "absolute",
          zIndex: 0,
          transition: "all 0.3s ease-in-out",
        }}
        disableGutters
        maxWidth={"100vw"}
      >
        <Suspense fallback={<CircularProgress sx={{ color: "#ED1E24" }} />}>
          <Canvas
            shadows
            camera={{
              position: [0, 0, 2.5],
              fov: 30, 
            }}
          >
            <Experience state={state} />
          </Canvas>
        </Suspense>
      </Container> */}

      {/* Button section */}
      {!isSmallUI && (
        <Stack p={2} alignItems={"center"}>
          <Stack
            width={"100%"}
            alignItems={"center"}
            justifyContent={"center"}
            gap={2}
            height={isSmallUI ? 0 : "fit-content"}
            paddingY={4}
            position={"relative"}
            borderRadius={4}
            sx={{
              borderTop: "2px solid #ffffff80",
              borderLeft: "2px solid #ffffff80",
              borderRight: "2px solid #ffffff20",
              borderBottom: "2px solid #ffffff20",
              backdropFilter: "blur(24px)",
              zIndex: 5,
              transition: "all 0.3s ease-in-out",
              background: "rgba(227, 201, 114, 0.24)", // ✅ applied background color
            }}
          >
            <Stack
              alignItems={"center"}
              gap={2}
              sx={{
                position: "absolute",
                top: isSmallUI ? -200 : -200,
                left: isSmallUI ? "80%" : "50%",
                transform: "translateX(-50%)",
              }}
            >
              {(state === "speaking" ||
                state === "recording" ||
                state === "processing") && (
                <IconButton
                  size="large"
                  aria-label="Stop conversation"
                  // disabled={!isAudioPlaying}
                  onClick={handleStopConversation}
                  sx={{
                    color: "white",
                    position: "absolute",
                    bottom: isSmallUI ? 80 : 0,
                    left: isSmallUI ? "50%" : -56,
                    transform: "translateX(-50%) translateY(-50%) ",
                    height: isSmallUI ? 30 : 60,
                    width: isSmallUI ? 30 : 60,
                    // border: "1px solid white",
                    borderRadius: "50%",
                    background: "#ff000082",
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  <Close
                    color="white"
                    sx={{
                      height: isSmallUI ? 20 : 32,
                      width: isSmallUI ? 20 : 32,
                    }}
                  />
                </IconButton>
              )}

              <Typography
                variant="body1"
                color={"white"}
                bgcolor={"#866A0033"}
                sx={{
                  backdropFilter: "blur(12px)",
                  padding: "8px 12px",
                  borderRadius: 9999,
                  fontWeight: 500,
                  fontSize: isSmallUI ? 10 : 14,
                  marginTop: 10,
                  display: isSmallUI ? "none" : "block",
                  transition: "all 0.3s ease-in-out",
                }}
              >
                {state === "recording"
                  ? "Listening..."
                  : state === "processing"
                  ? "Processing..."
                  : state === "speaking"
                  ? "Speaking..."
                  : "Press mic button to start conversation"}
              </Typography>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: isSmallUI ? 80 : 130,
                  width: isSmallUI ? 80 : 130,
                  borderRadius: "50%",
                  border: "none",
                  borderTop: `2px solid #FFCD28`,
                  borderLeft: `2px solid #FFCD28`,
                  background: "#ED1E24",
                  transition: "all 0.3s ease-in-out",
                  boxShadow: "0 0 0 20px #ffffff", // white outer/inner ring
                }}
                onClick={handleButtonClick}
                disabled={
                  state === "processing" ||
                  state === "speaking" ||
                  state === "hello"
                }
              >
                {state === "recording" ? (
                  // <Lottie
                  //   animationData={MicAnimation}
                  //   width={btnAnimationStyle.width}
                  //   height={btnAnimationStyle.height}
                  //   color={btnAnimationStyle.color}
                  // />
                  <AnimatedMicButton size={100} />
                ) : state === "processing" ? (
                  <Lottie
                    animationData={ProcessingAnimation}
                    width={btnAnimationStyle.width}
                    height={btnAnimationStyle.height}
                    color={btnAnimationStyle.color}
                  />
                ) : state === "speaking" ? (
                  <Lottie
                    animationData={SpeakingAnimation}
                    width={btnAnimationStyle.width}
                    height={btnAnimationStyle.height}
                    color={btnAnimationStyle.color}
                  />
                ) : state === "hello" ? (
                  <Lottie
                    animationData={SpeakingAnimation}
                    width={btnAnimationStyle.width}
                    height={btnAnimationStyle.height}
                    color={btnAnimationStyle.color}
                  />
                ) : (
                  <MicOutlined style={btnAnimationStyle} />
                )}
              </div>
            </Stack>

            <Stack direction={"row"} gap={2} mt={10}>
              {cta?.map((btn, index) => (
                <Btn key={index} {...btn} />
              ))}
            </Stack>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
}

export default React.memo(AvatarCanvas);
