import React from 'react';
import {
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
  FormHelperText,
} from '@mui/material';


export default function Select({
  label,
  value,
  onChange,
  options = [],
  error,
  helperText,
  fullWidth = true,
  ...props
}) {
  const classes = useStyles();
  const id = `select-${label?.replace(/\s/g, '-')}`;

  return (
    <FormControl fullWidth={fullWidth} error={!!error} className={classes.root}>
      <InputLabel id={id}>{label}</InputLabel>
      <MuiSelect
        labelId={id}
        value={value}
        label={label}
        onChange={onChange}
        {...props}
      >
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}