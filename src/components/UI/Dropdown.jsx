import React from 'react';
import { Autocomplete, TextField, Chip } from '@mui/material';


export default function Dropdown({
  label,
  options = [],
  value,
  onChange,
  multiple = false,
  placeholder,
  error,
  helperText,
  ...props
}) {
  const classes = useStyles();

  return (
    <Autocomplete
      multiple={multiple}
      options={options}
      getOptionLabel={(opt) => opt.label}
      value={value}
      onChange={(_, newValue) => onChange(newValue)}
      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip
            label={option.label}
            {...getTagProps({ index })}
            key={option.value}
          />
        ))
      }
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          variant="outlined"
          error={!!error}
          helperText={helperText}
          className={classes.root}
        />
      )}
      {...props}
    />
  );
}