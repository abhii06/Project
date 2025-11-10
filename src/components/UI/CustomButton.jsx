import React from "react";
import Button from "@mui/material/Button";
// import { theme } from "../../utils/theme";
import { useTheme } from "@emotion/react";

const CustomButton = ({
  variant = "text",
  color = "primary",
  size = "small",
  title = "title",
  startIcon,
  endIcon,
  disabled = false,
  onClick,
  href,
  type = "button",
  fullWidth = false,
  disableElevation = false,
  sx,
  ...props
}) => {
  const theme = useTheme();
  return (
    <Button
      title={title}
      variant={variant}
      color={color}
      size={size}
      startIcon={startIcon}
      endIcon={endIcon}
      disabled={disabled}
      onClick={onClick}
      href={href}
      type={type}
      fullWidth={fullWidth}
      disableElevation={disableElevation}
      sx={[
        {
          textTransform: "none",
          padding: "8px 24px",
          borderRadius: 4,
          ...(variant === "contained" && {
            background: theme.gradients.primary,
            color: "white",
            "&:disabled": {
              background: "#cfcfcf", // Solid color when disabled
              color: "#666", // Optional: Adjust text color
            },
          }),
          ...(variant === "outlined" && {
            background: "white",
            color: theme.palette.primary.main,
            "&:disabled": {
              background: "#cfcfcf", // Solid color when disabled
              color: "#666", // Optional: Adjust text color
            },
          }),
          ...(variant === "text" && {
            background: "transparent",
            color: theme.palette.primary.main,
            "&:disabled": {
              background: "transparent", // Solid color when disabled
              color: "#666", // Optional: Adjust text color
            },
          }),
        },
        sx,
      ]}
      {...props}
    >
      {props.children}
    </Button>
  );
};

export default CustomButton;
