// patientSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setAuthToken } from "../../services/apiService";
import { login as apiLogin } from "../../services/loginService";

// import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { getPatientDetailsByPhone } from "../../services/patientServices";

const initialState = {
  status: "idle",
  patientDetails: null,
};

// Async thunk for user login
export const patientLogin = createAsyncThunk(
  "patient/login",
  async (phoneNumber) => {
    try {
      const response = await getPatientDetailsByPhone(phoneNumber);
      console.log("rrr", response);
      return response;
    } catch (error) {
      throw error;
    }
  }
);

const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {
    clearPatientDetails: (state) => {
      state.status = "idle";
      state.patientDetails = null;
    },
    setPatientDetails: (state, action) => {
      state.patientDetails = action.payload.data;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(patientLogin.pending, (state) => {
        state.status = "loading";
      })
      .addCase(patientLogin.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.patientDetails = action.payload.data;
      })
      .addCase(patientLogin.rejected, (state, action) => {
        state.status = "failed";
      });
  },
});

export const { clearPatientDetails, setPatientDetails } = patientSlice.actions;

export default patientSlice.reducer;
