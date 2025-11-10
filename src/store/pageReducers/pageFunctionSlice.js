import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pageFunctions: null,
};

const pageFunctionSlice = createSlice({
  name: "pageFunctions",
  initialState,
  reducers: {
    updatePageFunctions: (state, action) => {
      state.pageFunctions = action.payload;
    },
    resetPageFunctions: () => initialState,
  },
});

export const { updatePageFunctions, resetPageFunctions } = pageFunctionSlice.actions;
export default pageFunctionSlice.reducer;
