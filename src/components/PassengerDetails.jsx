import React, { useState, useCallback, useMemo ,useEffect} from "react";
import {
  Box,
  IconButton,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import PassengerForm from "./PassengerForm";
import PassengerResult from "./PassengerResult";
import destinations from "./data/destinations.json";

export default function PassengerDetails({ aiMessage, title = "Booking" }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "lg"));



  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    other: "",
  });


  React.useEffect(() => {
    if (!aiMessage) return;

    const text = aiMessage;
    const nameMatch = text.match(/(?:name|customer)[:\s]*([A-Za-z\s]+)/i);
    const destMatch = text.match(/(?:to|destination)[:\s]*([A-Za-z\s]+)/i);

    setFormData({
      name: nameMatch ? nameMatch[1].trim() : "",
      phone: "9876543210",
      other: destMatch ? destMatch[1].trim() : "",
    });
  }, [aiMessage]);


  const [isSubmitted, setIsSubmitted] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [snackOpen, setSnackOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");


  const matchedDestination = useMemo(() => {
    const input = formData.other.trim().toLowerCase();
    if (!input) return null;
    return destinations.find(
      (d) =>
        d.city.toLowerCase().includes(input) ||
        input.includes(d.city.toLowerCase())
    );
  }, [formData.other]);

  const isFormValid =
    formData.name.trim() &&
    formData.phone.trim() &&
    formData.other.trim() &&
    !!matchedDestination;

  const destinationError = formData.other.trim() && !matchedDestination;



  const handleChange = (data) => {

    if (!data) return;
    setFormData({
      name: data.name || "",
      phone: data.phoneNumber || "",
      other: data.destination || "",
    });
  };



  const handleSubmit = async () => {
    if (!isFormValid) return;

    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const code = matchedDestination
      ? `${matchedDestination.code}${randomNum}`
      : `BKN${randomNum}`;

    const disc = matchedDestination?.discount ?? 0;

    setCouponCode(code);
    setDiscount(disc);
    setIsSubmitted(true);
    setSaveStatus("");

    const payload = {
      name: formData.name,
      phone: formData.phone,
      destination: formData.other,
      couponCode: code,
      discount: disc,
    };


    try {
      await axios.post("http://localhost:3000/api/passengers", payload);
      setSaveStatus("We have received your details!");
    } catch (err) {
      setSaveStatus("Save failed");
    }
  };

  const handleBack = () => {
    setIsSubmitted(false);
    setCouponCode("");
    setDiscount(0);
    setSaveStatus("");


    setFormData({ name: "", phone: "", other: "" });
  };

  const copyCode = useCallback(() => {
    navigator.clipboard.writeText(couponCode);
    setSnackOpen(true);
  }, [couponCode]);

    useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        handleBack();
      }, 30000); 

      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);
  
  return (
    <>
      <Box
        sx={{


          marginLeft: 300,
          maxWidth: 950,
          mx: "auto",

          maxHeight: 1000,

          p: { xs: 2.5, sm: 3.5 },
          borderRadius: 5,
          background:
            "linear-gradient(135deg, #fff8f5 0%, #fdf2f8 50%, #f5f9ff 100%)",
          boxShadow: "0 20px 60px rgba(214,40,40,0.15)",
          position: "relative",
        }}
        component={motion.div}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <AnimatePresence>
          {isSubmitted && (
            <IconButton
              onClick={handleBack}
              sx={{
                position: "absolute",
                top: 8,
                left: 8,
                bgcolor: "white",
                boxShadow: 1,
              }}
            >
              <ArrowBackIcon sx={{ color: "#d62828" }} />
            </IconButton>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div key="form">
              <PassengerForm
                formData={formData}
                onChange={handleChange}
                onSubmit={handleSubmit}
                isValid={isFormValid}
                destinationError={destinationError}
                title={title}
              />
            </motion.div>
          ) : (
            <motion.div key="result">
              <PassengerResult
                formData={formData}
                couponCode={couponCode}
                discount={discount}
                onCopy={copyCode}
                isMobile={isMobile}
                isTablet={isTablet}
              />


              {/* Status of saving the data */}
              {saveStatus && (
                <Alert
                  severity={saveStatus.includes("Saved") ? "success" : "error"}
                  sx={{ mt: 2 }}
                >
                  {saveStatus}
                </Alert>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      <Snackbar
        open={snackOpen}
        autoHideDuration={2000}
        onClose={() => setSnackOpen(false)}
      >
        <Alert severity="success" sx={{ bgcolor: "#d62828", color: "white" }}>
          Coupon code copied!
        </Alert>
      </Snackbar>

      
    </>
  );
}