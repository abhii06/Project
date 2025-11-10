import styled from "@emotion/styled";
import { Box, Grow, keyframes } from "@mui/material";

export default function MicProcessing() {
  const smoothBounce = keyframes`
  0%, 100% { 
    transform: translateY(0px);
    animation-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }
  50% { 
    transform: translateY(-15px);
    animation-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }
`;

  const AnimatedDot = styled(Box)(({ delay }) => ({
    width: "32px",
    height: "32px",
    backgroundColor: "white",
    borderRadius: "50%",
    animation: `${smoothBounce} 0.8s infinite ease-in-out`,
    animationDelay: `${delay}ms`,
  }));

  const DotsContainer = styled(Box)({
    display: "flex",
    alignItems: "center",
    gap: "2rem",
    height: 64,
  });

  return (
    <Grow in={true} timeout={500}>
      <DotsContainer>
        {/* Animated loading dots */}
        <AnimatedDot delay={0} />
        <AnimatedDot delay={150} />
        <AnimatedDot delay={300} />
        <AnimatedDot delay={450} />
      </DotsContainer>
    </Grow>
  );
}
