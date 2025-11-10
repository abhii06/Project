import { Alert, Snackbar, Typography } from "@mui/material";
import React from "react";

export default function SnackbarDefault({
  open,
  close,
  snackbarMessage,
  severity = "error",
  variant = "filled",
  autoHideDuration = 5000
}) {
  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      autoHideDuration={autoHideDuration}
      onClose={close}
      message={snackbarMessage}
      sx={{
        width: "80%",
      }}
    >
      <Alert
        onClose={close}
        severity={severity}
        variant={variant}
        sx={{
          width: "100%",
          padding: "8px 16px",
          backgroundColor: variant === "filled" ? "" : "white",
        }}
      >
        <Typography
          variant="body1"
          color={variant === "filled" ? "white" : severity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Typography>
      </Alert>
    </Snackbar>
  );
}
