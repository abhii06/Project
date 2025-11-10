// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Box,
  CircularProgress,
  Alert,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import PassengerTable from "../components/PassengerTable";
import axios from "axios";

const API_URL = "http://localhost:3000";

export default function Dashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // < 900px

  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/passengers`);
        setPassengers(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        setError("Failed to load passengers.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <Box
      sx={{
       
        minHeight: "100vh",
        bgcolor: "background.default",
        py: { xs: 2, md: 4 },
        px: { xs: 1, md: 2 },
      }}
    >
      <Container maxWidth={false} disableGutters={isMobile}>
      
        <Paper
          elevation={3}
                  sx={{
                      p: { xs: 2, md: 4 },
                      borderRadius: { xs: 2, md: 3 },
                      width: "100%",
                      maxWidth: { xs: "100%", md: "1600px" },
                      mx: "auto",
                      height: {
                          xs: "600px",   
                          sm: "700px",  
                          md: "750px",   
                          lg: "800px",
                      },
                  }}
        >
          <Typography
            variant={isMobile ? "h5" : "h4"}
            fontWeight="bold"
            gutterBottom
            color="primary"
          >
            Passenger Dashboard
          </Typography>

          {loading && (
            <Box display="flex" justifyContent="center" py={4}>
              <CircularProgress size={isMobile ? 40 : 56} />
            </Box>
          )}
          {error && <Alert severity="error">{error}</Alert>}
          {!loading && !error && passengers.length === 0 && (
            <Alert severity="info">No passenger data available.</Alert>
          )}

        
          {!loading && !error && passengers.length > 0 && (
            <PassengerTable passengers={passengers} isMobile={isMobile} />
          )}
        </Paper>
      </Container>
    </Box>
  );
}