import React from 'react';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';


export default function Input({
  label,
  type = 'text',
  placeholder,
  error,
  helperText,
  fullWidth = true,
  ...props
}) {
  const classes = useStyles();
  const [showPassword, setShowPassword] = React.useState(false);

  const isPassword = type === 'password';

  return (
    <TextField
      label={label}
      type={isPassword && showPassword ? 'text' : type}
      placeholder={placeholder}
      variant="outlined"
      error={!!error}
      helperText={helperText}
      fullWidth={fullWidth}
      className={classes.root}
      InputProps={
        isPassword
          ? {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }
          : undefined
      }
      {...props}
    />
  );
}