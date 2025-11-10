
import React, { Suspense, useEffect } from "react";
import "./App.css";
import { Box, CircularProgress, Stack } from "@mui/material";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import TnC from "./pages/TnC";
import ErrorSnackbar from "./components/UI/ErrorSnackbar";
import { InactivityProvider } from "./providers/InactivityProvider";
import CountdownBanner from "./components/helpers/CountdownBanner";
import GlobalClickSound from "./utils/GlobalClickSound";
import NavigationHandler from "./components/NavigationHandler";
import OfflineIndicator from "./components/helpers/OfflineIndicator";
import HomePage from "./pages/HomePage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { themes } from "./theme/theme.jsx";
import { useSelector } from "react-redux";
import Login from "./pages/auth/Login.jsx";

export default function App() {
  const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);

  return (
    <Box
      sx={{

        overflow: "hidden",
        height: "100dvh",
        background: `url(${themes.default}) center center/cover`,
      }}
    >
      <OfflineIndicator />
      <GlobalClickSound />
      <Suspense
        fallback={
          <Stack
            height={"100%"}
            width={"100%"}
            justifyContent={"center"}
            alignItems={"center"}
          >
            <CircularProgress />
          </Stack>
        }
      >
        <BrowserRouter>
          <NavigationHandler />
          <InactivityProvider timeout={30000}>
            <CountdownBanner />
            <Routes>
              {!isLoggedIn ? <>
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<Navigate to="/login" />} />
              </>
                : <>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/terms-and-conditions" element={<TnC />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </>}
            </Routes>
          </InactivityProvider>
        </BrowserRouter>
      </Suspense>
      <ErrorSnackbar />
    </Box>
  );
}