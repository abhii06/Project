import React, { useEffect, useState } from "react";
import {
  Stack,
  TextField,
  Button,
  InputAdornment,
  Typography,
} from "@mui/material";
import { Person as PersonIcon, Phone as PhoneIcon, Flight as FlightIcon } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useConversationManager } from "../context/ConversationContext";

export default function PassengerForm({ onChange, onSubmit, destinationError }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [destination, setDestination] = useState("");
  const [name, setName] = useState("");

  const { aiResponse, handleSend } = useConversationManager();
  useEffect(() => {
  const cleanNumber = (num) => String(num || "").replace(/\D/g, "");

    setPhoneNumber( cleanNumber(String(aiResponse?.phoneNumber || "")));
    setDestination(String(aiResponse?.destination || ""));
    setName(String(aiResponse?.name || ""));
  }, [aiResponse]);

  useEffect(() => {
    onChange?.({ name, phoneNumber, destination });
  }, [name, phoneNumber, destination]);

  useEffect(() => {
    if (aiResponse?.funToTrigger === "handleSubmit") {
      onSubmit();
    }
  }, [aiResponse])


  const isFormValid =
    String(name).trim() !== "" &&
    String(phoneNumber).trim().length >= 10 &&
    String(destination).trim() !== "";

  const fields = [
    { name: "name", label: "Full Name", Icon: PersonIcon, value: name, setter: setName },
    { name: "phone", label: "Phone Number", Icon: PhoneIcon, value: phoneNumber, setter: setPhoneNumber },
    { name: "other", label: "Destination", Icon: FlightIcon, value: destination, setter: setDestination },
  ];

  return (
    <Stack spacing={3} component={motion.div}
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <Typography
        variant="h4"
        fontWeight={800}
        sx={{
          background: "linear-gradient(90deg, #d62828, #f48c06)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.8px",
          textAlign: { xs: "center", sm: "left" },
        }}
      >
        Enter Your Details
      </Typography>

      <Stack spacing={3}>
        {fields.map(({ name, label, Icon, value, setter }) => (
          <TextField
            key={name}
            label={label}
            name={name}
            value={value}
            onChange={(e) => setter(e.target.value)}
            fullWidth
            variant="outlined"
            size="large"
            required
            error={name === "other" && destinationError}
            helperText={
              name === "other" && destinationError
                ? "Enter a valid destination (e.g., Mumbai)"
                : ""
            }
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Icon sx={{ color: "#d62828", fontSize: 20 }} />
                </InputAdornment>
              ),
              sx: {
                borderRadius: 3,
                fontSize: "1.5rem",
                fontWeight: 500,
                "& .MuiOutlinedInput-input": { py: 2 },
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "rgba(255,255,255,0.9)",
                transition: "all 0.3s ease",
                "&:hover": { bgcolor: "white", boxShadow: "0 0 0 2px rgba(214,40,40,0.1)" },
                "&.Mui-focused": {
                  bgcolor: "white",
                  boxShadow: "0 0 0 3px rgba(214,40,40,0.2)",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#d62828" },
                },
              },
              "& .MuiInputLabel-root": {
                fontWeight: 600,
                color: "#d62828",
                "&.Mui-focused": { color: "#d62828" },
              },
            }}
          />
        ))}

        <Button
          fullWidth
          variant="contained"
          onClick={() => handleSend("All details are correct Submit My Form")}
          disabled={!isFormValid}
          size="large"
          component={motion.div}
          whileHover={{ scale: isFormValid ? 1.02 : 1 }}
          whileTap={{ scale: isFormValid ? 0.98 : 1 }}
          sx={{
            py: 2,
            borderRadius: 3,
            fontSize: "1.1rem",
            fontWeight: 700,
            background: isFormValid
              ? "linear-gradient(45deg, #d62828, #f48c06)"
              : "#e0e0e0",
            color: isFormValid ? "white" : "#999",
            boxShadow: isFormValid ? "0 8px 25px rgba(214,40,40,0.3)" : "none",
            "&:hover": {
              background: isFormValid
                ? "linear-gradient(45deg, #b81f1f, #e07b00)"
                : "#e0e0e0",
              boxShadow: isFormValid ? "0 12px 35px rgba(214,40,40,0.4)" : "none",
            },
          }}
        >
          {isFormValid ? "Generate Coupon" : "Complete All Fields"}
        </Button>
      </Stack>
    </Stack>
  );
}
