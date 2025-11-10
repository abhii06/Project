import React from "react";
import TextField from "@mui/material/TextField";
// import { theme } from "../../utils/theme";
import { useTheme } from "@emotion/react";
import { themes } from "../../theme/theme";

const CustomTextField = ({
  // defaultValue="",
  disabled,
  focused,
  variant,
  margin = "none",
  fullWidth = true,
  required = false,
  multiline = false,
  rows,
  label,
  placeholder,
  helperText,
  error = false,
  type = "text",
  value,
  onChange,
  InputProps,
  InputLabelProps,
  SelectProps,
  size = "small",
  sx,
  ...props
}) => {
  const theme = useTheme();
  return variant === "primary" ? (
    <TextField
      // defaultValue={defaultValue}
      focused={focused}
      disabled={disabled}
      // variant={variant}
      margin={margin}
      fullWidth={fullWidth}
      required={required}
      multiline={multiline}
      rows={rows}
      label={label}
      placeholder={placeholder}
      helperText={helperText}
      error={error}
      type={type}
      value={value}
      onChange={onChange}
      slotProps={{
        input: InputProps,
        inputLabel: InputLabelProps,
        select: SelectProps,
      }}
      size={size}
      sx={[
        {
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
            borderRadius: 2,
            bgcolor: theme.palette.background.default,
            zIndex: 0,
          },
          "& .MuiInputBase-input, .MuiOutlinedInput-input": {
            color: "#000000",
            zIndex: 2,
          },
          "& .MuiInputLabel-root": {
            zIndex: 10,
          },
        },
        sx,
      ]}
      {...props}
    />
  ) : variant === "secondary" ? (
    <TextField
      focused={focused}
      disabled={disabled}
      // variant={variant}
      margin={margin}
      fullWidth={fullWidth}
      required={required}
      multiline={multiline}
      rows={rows}
      label={label}
      placeholder={placeholder}
      helperText={helperText}
      error={error}
      type={type}
      value={value}
      onChange={onChange}
      slotProps={{
        input: InputProps,
        inputLabel: InputLabelProps,
        select: SelectProps,
      }}
      size={size}
      sx={[
        {
          width: "100%",
          maxWidth: 400,
          "& .MuiInputAdornment-root": {
            zIndex: 2,
          },
          "& .MuiOutlinedInput-notchedOutline": {
            border: "none",
            borderRadius: 2,
            bgcolor: themes.default.palette.grey[200],
            zIndex: 0,
          },
          "& .MuiInputBase-input, .MuiOutlinedInput-input": {
            color: "#000000",
            zIndex: 2,
            textAlign: "center",
          },
        },
        sx,
      ]}
      {...props}
      // onChange={handleOTP}
    />
  ) : (
    <TextField
      focused={focused}
      disabled={disabled}
      // variant={variant}
      margin={margin}
      fullWidth={fullWidth}
      required={required}
      multiline={multiline}
      rows={rows}
      label={label}
      placeholder={placeholder}
      helperText={helperText}
      error={error}
      type={type}
      value={value}
      onChange={onChange}
      slotProps={{
        input: InputProps,
        inputLabel: InputLabelProps,
        select: SelectProps,
      }}
      size={size}
      sx={{
        width: "100%",
        "& .MuiInputAdornment-root": {
          zIndex: 2,
        },
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none",
          borderRadius: 0,
          // bgcolor: themes.default.palette.grey[200],
          zIndex: 0,
        },
        "& .MuiInputBase-input, .MuiOutlinedInput-input": {
          color: "#000000",
          zIndex: 2,
        },
      }}
      // onChange={handleOTP}
    />
  );
};

export default CustomTextField;
