import React, { useEffect, useRef, useState } from "react";
import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { themes } from "../../theme/theme";

const TextTypingEffect = ({
  text,
  speed = 70,
  delay = 0,
  variant = "h6",
  color,
  sx,
}) => {
  const [typedText, setTypedText] = useState("");
  const [visibleText, setVisibleText] = useState("");

  const beautifyText = (
    text,
    highlightColor = themes.default.palette.primary.main
  ) => {
    const parts = text.split("**");
    let isHighlighted = false;

    return parts.map((part, index) => {
      if (isHighlighted) {
        // highlighted text
        isHighlighted = false;
        return (
          <span key={index} style={{ color: highlightColor, fontWeight: 700 }}>
            {part}
          </span>
        );
      } else {
        // normal text
        isHighlighted = true;
        return <span key={index}>{part}</span>;
      }
    });
  };

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const adjustedSpeed = Math.max(10, 300 - speed);

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setTypedText((prev) => {
          const next = text.slice(0, i + 1);
          i++;
          if (i > text.length) clearInterval(interval);
          return next;
        });
      }, adjustedSpeed);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, speed, delay]);

  // Calculate visible text with max 20 words, always showing the last word
  useEffect(() => {
    if (!typedText) {
      setVisibleText("");
      return;
    }

    const calculateVisibleText = () => {
      const words = typedText.trim().split(/\s+/); // Split by whitespace
      if (words.length === 0) {
        setVisibleText("");
        return;
      }

      // If 20 words or fewer, show all
      if (words.length <= 20) {
        setVisibleText(typedText);
        return;
      }

      // More than 20 words - show last 20 words with ellipsis
      const last20Words = words.slice(-20);
      const visibleText = "..." + last20Words.join(" ");

      setVisibleText(visibleText);
    };

    calculateVisibleText();
  }, [typedText]); // Removed resize observer since we no longer depend on container width

  return (
    <Typography
      variant={variant}
      color={color}
      sx={{
        whiteSpace: "pre-wrap",
        lineHeight: 1.2,
        py: 1,
        fontWeight: 600,
        ...sx,
      }}
      textAlign="center"
    >
      <motion.span
        key={visibleText}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {beautifyText(visibleText)}
      </motion.span>
    </Typography>
  );
};

export default TextTypingEffect;
