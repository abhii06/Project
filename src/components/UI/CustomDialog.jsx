import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
// import { theme } from '../../utils/theme';
import { useTheme } from "@emotion/react";
import { Grow } from "@mui/material";

const CustomDialog = ({
  open,
  onClose,
  title,
  contentText,
  actions,
  fullScreen = false,
  maxWidth = "sm",
  fullWidth = true,
  sx,
  ...props
}) => {
  const theme = useTheme();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      slots={{ transition: Grow }}
      slotProps={{
        transition: { timeout: 500 },
        backdrop: { sx: { backdropFilter: "blur(10px)" } },
      }}
      sx={sx}
      {...props}
    >
      {title && (
        <DialogTitle sx={{ marginTop: 2 }} color={theme.palette.primary.main}>
          {title}
        </DialogTitle>
      )}
      <DialogContent
        sx={{
          // maxHeight: "300px",
          overflow: "visible",
        }}
      >
        {contentText && <DialogContentText>{contentText}</DialogContentText>}
        {props.children}
      </DialogContent>
      {actions && (
        <DialogActions
          sx={{
            marginBottom: 2,
          }}
        >
          {actions?.map((action, index) => (
            <Button
              key={index}
              onClick={action.onClick}
              color={action.color || "primary"}
              type="button"
            >
              {action.label}
            </Button>
          ))}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default CustomDialog;
