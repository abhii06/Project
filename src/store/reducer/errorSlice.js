import { createSlice } from "@reduxjs/toolkit";

const errorSlice = createSlice({
  name: "error",
  initialState: { message: null, statusCode: null },
  reducers: {
    setError: (state, action) => {
      state.message = action.payload;
      state.statusCode = action.payload?.statusCode || null;
    },
    clearError: (state) => {
      state.message = null;
      state.statusCode = null;
    },
  },
});

export const { setError, clearError } = errorSlice.actions;
export default errorSlice.reducer;
