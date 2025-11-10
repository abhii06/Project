import { Box, Typography, CircularProgress, Fade } from "@mui/material";
import { useInactivity } from "../../context/InactivityContext";

const CountdownBanner = () => {
  const { countdown } = useInactivity();

  if (countdown === null) return null;

  const progress = countdown * 10; // if countdown is from 10s → 0

  return (
    <Fade in>
      <Box
        sx={{
          position: "fixed",
          top: 100,
          right: 32,
          width: 80,
          height: 80,
          zIndex: 9999,
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "inline-flex",
            backgroundColor: "rgba(0,0,0,0.6)",
            borderRadius: "50%",
            padding: 1,
          }}
        >
          <CircularProgress
            variant="determinate"
            value={progress}
            size={80}
            thickness={4}
            sx={{
              color: "#ff4d4f",
            }}
          />
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: "absolute",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="h6" fontSize={32} fontWeight={700} component="div" color="white">
              {countdown}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Fade>
  );
};

export default CountdownBanner;
