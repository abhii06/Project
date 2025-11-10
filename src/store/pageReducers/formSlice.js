import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "", // keep for compatibility
  titleName: "1",
  firstName: "",
  lastName: "",
  fatherName: "",
  email: "",
  phone: "",
  gender: "",
  dob: "",
  address: "",
  country: 97,
  state: null,
  city: null,
  district: null,
  pincode: "",

  // Extra fields from dataset
  maritalStatus: "",
  guardianName: "",
  desiredDoctor: "",
  nationality: true,
  declarationName: "",
  declarationAge: 0,
  declaration: true,
  profileImage: "",
  otp: "",
};

const formSlice = createSlice({
  name: "registrationForm",
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      if (field in state) {
        state[field] = value;
      } else {
        console.warn(`Field "${field}" not found in form state`);
      }
    },
    resetForm: () => initialState,
  },
});

export const { updateField, resetForm } = formSlice.actions;
export default formSlice.reducer;
