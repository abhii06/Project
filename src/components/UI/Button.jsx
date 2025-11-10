import React from 'react';
import { Button as MuiButton, CircularProgress } from '@mui/material';
// import { useStyles } from './Button.styles';

export default function Button({
  children,
  variant = 'contained',     // contained | outlined | text
  color = 'primary',         // primary | secondary | error | success | etc.
  size = 'medium',           // small | medium | large
  fullWidth = false,
  disabled = false,
  loading = false,
  startIcon,
  endIcon,
  onClick,
  type = 'button',
  sx,
  ...props
}) {
  const classes = useStyles();

  return (
    <MuiButton
      variant={variant}
      color={color}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      startIcon={loading ? undefined : startIcon}
      endIcon={loading ? undefined : endIcon}
      onClick={onClick}
      type={type}
      className={classes.root}
      sx={{ textTransform: 'none', ...sx }}
      {...props}
    >
      {loading ? (
        <>
          <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
          Loading...
        </>
      ) : (
        children
      )}
    </MuiButton>
  );
}