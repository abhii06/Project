import React, { useEffect, useState } from "react";
import {
  Fade,
  Paper,
  Typography,
  alpha,
  keyframes,
  styled,
  useTheme,
} from "@mui/material";
import { useConversationManager } from "../../context/ConversationContext";

const prompts = [
  {
    label: "Looking for a premium drink for your trip?",
    query: "I want to do order food.",
  },
  {
    label: "Want me to help you choose the perfect liquor?",
    query: "I want to order food.",
  },
  {
    label: "Let’s grab a drink deal before your flight!",
    query: "Can you help me find some food?",
  },
];

export default function QueryBubble() {
  const [currentBubble, setCurrentBubble] = useState(null);
  const { state, handleSend } = useConversationManager();
  const bounceIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.8) translateY(10px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
`;

  const pulse = keyframes`
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
    100% {
      transform: scale(1);
    }
  `;

  const ThinkingBubble = styled(Paper)(({ theme }) => ({
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.40)",
    color: theme.palette.text.primary,
    padding: theme.spacing(1, 1.5),
    borderRadius: 20,
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
    backdropFilter: "blur(12px)",
    border: `1px solid ${alpha(theme.palette.common.white, 0.3)}`,
    fontSize: 16,
    fontWeight: 300,
    maxWidth: 300,
    zIndex: 9999,
    cursor: "pointer",
    transition: "all 0.3s ease",
    animation: `${bounceIn} 0.5s ease-out forwards`,
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 1)",
      transform: "translateY(-2px)",
      boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)",
      animation: `${pulse} 1s ease-in-out infinite`,
    },
    "&::before": {
      content: '""',
      position: "absolute",
      bottom: -8,
      left: 30,
      width: 0,
      height: 0,
      borderLeft: "8px solid transparent",
      borderRight: "8px solid transparent",
      borderTop: `8px solid rgba(255, 255, 255, 0.95)`,
    },
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: -15,
      left: 40,
      width: 6,
      height: 6,
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      borderRadius: "50%",
      boxShadow: `-8px 2px 0 -2px rgba(255, 255, 255, 0.7), -14px 4px 0 -4px rgba(255, 255, 255, 0.5)`,
    },
  }));

  const handleBubbleClick = (bubble) => {
    // Handle the bubble click - you can send the query or perform any action
    handleSend(bubble?.text?.query);
    setCurrentBubble(null);
  };

  const positions = [
    { name: "top-left", style: { top: "20%", left: "5%" } },
    { name: "top-right", style: { top: "10%", right: "5%" } },
    { name: "left", style: { top: "30%", left: "5%" } },
    { name: "right", style: { top: "35%", right: "5%" } },
    { name: "center-left", style: { top: "40%", left: "5%" } },
    { name: "center-right", style: { top: "45%", right: "5%" } },
  ];

  const createThinkingBubble = () => {
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    const randomPosition =
      positions[Math.floor(Math.random() * positions.length)];

    const bubble = {
      id: Date.now(),
      text: randomPrompt,
      position: randomPosition.name,
      style: randomPosition.style,
    };

    setCurrentBubble(bubble);

    // Remove bubble after 5 seconds
    setTimeout(() => {
      setCurrentBubble(null);
    }, 5000);
  };

  useEffect(() => {
    // Create first bubble after 3 seconds
    const initialTimeout = setTimeout(createThinkingBubble, 8000);

    // Then create new bubbles every 8 seconds
    const bubbleInterval = setInterval(createThinkingBubble, 8000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(bubbleInterval);
    };
  }, []);
  return (
    <Fade in={!!currentBubble && state === "idle"} timeout={500} unmountOnExit>
      <ThinkingBubble
        style={currentBubble?.style}
        elevation={8}
        onClick={() => handleBubbleClick(currentBubble)}
      >
        <Typography variant="body2" fontWeight={700} fontSize={32}>
          {currentBubble?.text?.label}
        </Typography>
      </ThinkingBubble>
    </Fade>
  );
}
