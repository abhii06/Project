import React from "react";
import {
  Stack,
  Paper,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import {
  Person as PersonIcon,
  Phone as PhoneIcon,
  Flight as FlightIcon,
  ContentCopy as ContentCopyIcon,
  Percent as PercentIcon,
} from "@mui/icons-material";
import QRCode from "react-qr-code";
import { motion, AnimatePresence } from "framer-motion";


const details = [
  { label: "Name", key: "name", Icon: PersonIcon },
  { label: "Phone", key: "phone", Icon: PhoneIcon },
  { label: "Destination", key: "other", Icon: FlightIcon },
  { label: "Discount", key: "discount", Icon: PercentIcon, format: (v) => `${v}% OFF` },
];

export default function PassengerResult({
  formData,
  couponCode,
  discount,
  onCopy,
  isMobile,
  isTablet,
}) {
  const firstName = formData.name.split(" ")[0];
  const enrichedData = { ...formData, discount };



  const adaniDutyFreeURL = "https://www.adanione.com/services/duty-free";

  return (
    <AnimatePresence>
      <Stack
        maxHeight={"500"}
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 4, sm: 6 }}
        alignItems="stretch"
      >

        <Stack flex={1} spacing={3}
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Typography
            variant="h4"
            fontWeight={800}

            sx={{
              background: "linear-gradient(90deg, #d62828, #f48c06)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.8px",
              textAlign: { xs: "center", },

            }}
          >
            Customer Details
          </Typography>

          {details.map(({ label, key, Icon, format }) => (
            <Paper
              key={label}
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.95)",
                border: "1px solid rgba(214,40,40,0.15)",
                boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Icon sx={{ color: "#d62828", fontSize: 24 }} />
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={600}>
                    {label}
                  </Typography>
                  <Typography variant="h6" fontWeight={600} color="text.primary">
                    {format ? format(enrichedData[key]) : enrichedData[key]}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          ))}


        </Stack>
        <Stack
          flex={1}
          alignItems="center"
          justifyContent="center"
          spacing={4}
          component={motion.div}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 50, opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{
              background: "linear-gradient(90deg, #d62828, #f48c06)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Welcome {firstName}!
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            textAlign="center"
            maxWidth={300}
            fontWeight={500}
          >
            Scan QR to connect with us!!
          </Typography>
          <Paper
          elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              bgcolor: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(16px)",
              border: "2px solid rgba(255,255,255,0.4)",
              boxShadow: "0 15px 35px rgba(214,40,40,0.2)",
            }}
            component={motion.div}
            initial={{ scale: 0.7, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.5, type: "spring" }}
          >
            <QRCode
              value={adaniDutyFreeURL}
              size={isMobile ? 160 : isTablet ? 180 : 200}
              level="H"
            />
          </Paper>
          <Box
            sx={{
              px: 3,
              py: 1.5,
              borderRadius: 3,
              bgcolor: "#d62828",
              color: "white",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            Valid for 24 hours
            {discount > 0 && <PercentIcon fontSize="small" />}
            {discount > 0 && ` | ${discount}% OFF`}
          </Box>


          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: "linear-gradient(45deg, #d62828, #f48c06)",
              color: "white",
              boxShadow: "0 12px 40px rgba(214,40,40,0.3)",
              width: { xs: "100px", sm: "80px", md: "400px" },
              height: { xs: "100px", sm: "60px" },
              display: "flex",
              alignItems: "center",
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="caption" fontSize={15} fontWeight={600} marginLeft={3}>Coupon Code</Typography>
                <Typography
                  variant="h4"
                  fontWeight={800}
                  marginLeft={3}
                  sx={{ fontFamily: "monospace", letterSpacing: 3 }}
                >
                  {couponCode}
                </Typography>

              </Box>

              <IconButton onClick={onCopy} sx={{ color: "white" }}>
                <ContentCopyIcon sx={{ fontSize: 28, width: 40, height: 40, marginLeft: 10 }} />
              </IconButton>
            </Stack>
          </Paper>
        </Stack>
      </Stack>
    </AnimatePresence>
  );
}