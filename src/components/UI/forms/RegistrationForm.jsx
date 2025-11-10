import React, { useState } from 'react';
import {
  Box,
  Button,
  Paper,
  Typography,
  Container,
  Stack,
} from '@mui/material';
import Input from '../Input';
import Select from '../Select';
// import { Input, Select, Dropdown, Checkbox } from '../index';

const GENDERS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const INTERESTS = [
  { value: 'coding', label: 'Coding' },
  { value: 'design', label: 'Design' },
  { value: 'music', label: 'Music' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'sports', label: 'Sports' },
];

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    gender: '',
    interests: [],
    terms: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleDropdownChange = (values) => {
    setFormData((prev) => ({ ...prev, interests: values.map((v) => v.value) }));
  };

  const handleCheckboxChange = (e) => {
    setFormData((prev) => ({ ...prev, terms: e.target.checked }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.includes('@')) newErrors.email = 'Valid email is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be 6+ chars';
    if (!formData.gender) newErrors.gender = 'Please select gender';
    if (formData.interests.length === 0) newErrors.interests = 'Select at least one interest';
    if (!formData.terms) newErrors.terms = 'You must accept the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form Submitted:', formData);
      alert('Registration Successful! Check console.');
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={4} sx={{ p: 4, mt: 6, borderRadius: 2 }}>
        <Typography variant="h5" align="center" gutterBottom fontWeight="bold">
          Create Account
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5}>

            {/* First Name */}
            <Input
              label="First Name"
              value={formData.firstName}
              onChange={handleChange('firstName')}
              error={errors.firstName}
              helperText={errors.firstName}
            />

            {/* Last Name */}
            <Input
              label="Last Name"
              value={formData.lastName}
              onChange={handleChange('lastName')}
              error={errors.lastName}
              helperText={errors.lastName}
            />

            {/* Email */}
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              error={errors.email}
              helperText={errors.email}
            />

            {/* Password */}
            <Input
              label="Password"
              type="password"
              value={formData.password}
              onChange={handleChange('password')}
              error={errors.password}
              helperText={errors.password || 'Minimum 6 characters'}
            />

            {/* Gender Select */}
            <Select
              label="Gender"
              value={formData.gender}
              onChange={handleChange('gender')}
              options={GENDERS}
              error={errors.gender}
              helperText={errors.gender}
            />

            {/* Interests Dropdown */}
            <Dropdown
              label="Your Interests"
              multiple
              options={INTERESTS}
              value={INTERESTS.filter((opt) => formData.interests.includes(opt.value))}
              onChange={handleDropdownChange}
              error={errors.interests}
              helperText={errors.interests}
            />

            {/* Terms Checkbox */}
            <Checkbox
              label="I agree to the Terms & Conditions"
              checked={formData.terms}
              onChange={handleCheckboxChange}
            />
            {errors.terms && (
              <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                {errors.terms}
              </Typography>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 2, py: 1.5, fontWeight: 'bold' }}
            >
              Register Now
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
}