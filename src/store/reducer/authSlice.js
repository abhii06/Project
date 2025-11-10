// authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setAuthToken } from "../../services/apiService";
import { login as apiLogin } from "../../services/loginService";

// import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const initialState = {
  isLoggedIn: false,
  user: null,
  token: null,
  status: "idle",
  error: null,
};

// Async thunk for user login
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }) => {
    try {
      const response = await apiLogin(email, password);
      console.log("rrr", response);
      return response;
    } catch (error) {
      throw error;
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.token = null;
      setAuthToken(null);
      // Clear persisted state
      storage.removeItem("persist:root");
    },
    setCredentials: (state, action) => {
      // console.log('action', action)
      state.isLoggedIn = true;
      state.user = action.payload.token?.currentVendor;
      state.token = action.payload.token?.access_token;
      setAuthToken(action.payload.token?.access_token);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.isLoggedIn = true;
        state.user = action.payload.token?.currentVendor;
        state.token = action.payload.token?.access_token;
        setAuthToken(action.payload.token?.access_token); // Set the token for future API calls
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { logout, setCredentials } = authSlice.actions;

export default authSlice.reducer;
