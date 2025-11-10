import React from "react";
import { Snackbar, Alert } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
// import { clearError } from "../../store/reducer/errorSlice";

const ErrorSnackbar = () => {
  const error = "";
  // const error = useSelector((state) => state.error.message);
  const dispatch = useDispatch();

  const handleClose = () => {
    // dispatch(clearError());
  };

  // console.log('error', error)

  return (
    <Snackbar
      open={!!error}
      autoHideDuration={4000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
    >
      <Alert severity="error" onClose={handleClose}>
        {typeof error === "string"
          ? error
          : typeof error?.message?.message === "string"
          ? error?.message?.message
          : typeof error?.response?.error?.message === "string"
          ? error?.response?.error?.message
          : typeof error?.response?.message === "string"
          ? error?.response?.message
          : "An unexpected error occurred"}
      </Alert>
    </Snackbar>
  );
};

export default ErrorSnackbar;
