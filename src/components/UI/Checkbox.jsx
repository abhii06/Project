import React from 'react';
import {
  FormControlLabel,
  Checkbox as MuiCheckbox,
  FormGroup,
  FormHelperText,
} from '@mui/material';


export default function Checkbox({
  label,
  checked,
  onChange,
  error,
  helperText,
  group = false,
  options = [],
  ...props
}) {
  const classes = useStyles();

  if (group) {
    return (
      <FormGroup className={classes.root}>
        {options.map((opt) => (
          <FormControlLabel
            key={opt.value}
            control={
              <MuiCheckbox
                checked={checked.includes(opt.value)}
                onChange={(e) => {
                  const val = opt.value;
                  const newChecked = e.target.checked
                    ? [...checked, val]
                    : checked.filter((v) => v !== val);
                  onChange(newChecked);
                }}
              />
            }
            label={opt.label}
          />
        ))}
        {helperText && <FormHelperText error={!!error}>{helperText}</FormHelperText>}
      </FormGroup>
    );
  }

  return (
    <FormControlLabel
      control={
        <MuiCheckbox checked={checked} onChange={onChange} color="primary" {...props} />
      }
      label={label}
      className={classes.root}
    />
  );
}