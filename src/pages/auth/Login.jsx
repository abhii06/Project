import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  Link,
  OutlinedInput,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { login } from "../../store/reducer/authSlice";
import CustomButton from "../../components/UI/CustomButton";
import CustomDialog from "../../components/UI/CustomDialog";
import CustomTextField from "../../components/UI/CustomTextField";
import { heyAlphaLogo } from "../../assets/assets";
// import WrapperMain from "../../components/headers/WrapperMain";

const Login = () => {
  const [email, setEmail] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [password, setPassword] = useState("");
  const [open, setOpen] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = React.useState(false);

  const handleChangeFilter = (event) => {
    console.log(event.target.value);
    setFilterValue(event.target.value);
  };

  const handleClick = () => {
    dispatch(login({ email, password }))
      .unwrap()
      .catch((err) => {
        const errorMessage = Array.isArray(err)
          ? err.map((e) => e.message).join(", ")
          : "Login failed";
        setSnackbarMessage(errorMessage);
        setOpenSnackbar(true);
      });
  };

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpenSnackbar(false);
  };

  // const handleInitateForgotPassword = (forgotEmail) => {
  //   initiateForgetPassword(forgotEmail)
  //     .then((res) => {
  //       if (res?.status === "OK") {
  //         alert(res?.message);
  //       }
  //     })
  //     .catch((err) => {
  //       alert("Login failed: " + err);
  //     });
  // };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleClick();
    }
  };

  const handleSubmitEmail = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    const email = formJson.email;
    handleClose();
  };

  const actions = [
    { label: "Cancel", onClick: handleClose, color: "primary" },
    {
      label: "Send",
      onClick: () => handleInitateForgotPassword(forgotEmail),
      color: "primary",
    },
  ];

  return (
    // <WrapperMain>
    <Container
    sx={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: "16px",
      height: "100%",
      backgroundColor: "000000",
      // padding:'0px !important'
    }}
    maxWidth={"sm"}
    >
    <Snackbar
      open={openSnackbar}
      autoHideDuration={5000}
      onClose={handleCloseSnackbar}
      message="Successfully logged in."
    />
        <img
          src={heyAlphaLogo}
          alt="Hey Alpha Logo"
          width={96}
          height={96}
          style={{
            margin: "0 auto 24px",
          }}
        />
        <Stack spacing={2} sx={{}}>
          <CustomTextField
            required
            id="outlined-required"
            label={"Email"}
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <FormControl>
            <CustomTextField
              required
              id="outlined-adornment-password"
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end" sx={{ zIndex: 1 }}>
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              label={"Password"}
              value={password}
              onKeyDown={handleKeyDown}
            />
          </FormControl>

          {/* <Button onClick={handleCLick}>Login</Button> */}
          {/* <Link onClick={handleOpen} variant="body1">
            {" "}
            {text.forgotPasswordLink || "Forgot password"}
          </Link> */}

          <CustomDialog
            open={open}
            onClose={handleClose}
            title={"Forgot Password"}
            contentText={"Please enter your vendor email address."}
            PaperProps={{
              component: "form",
              onSubmit: handleSubmitEmail,
            }}
            actions={actions}
          >
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="Email Address"
              type="email"
              fullWidth
              variant="standard"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />
          </CustomDialog>

          <CustomButton
            variant="contained"
            size="large"
            onClick={handleClick}
            disabled={status === "loading"}
          >
            {status === "loading" ? "Logging in..." : "Login"}
          </CustomButton>
          {/* {error && <p style={{ color: "red" }}>{error}</p>} */}
        </Stack>
        <Typography variant="body1">
          {"By logging in, you're agree to our"}{" "}
          <Link href="/terms-and-conditions">
            {"Terms and Conditions"}
          </Link>
        </Typography>
      </Container>
    // </WrapperMain>
  );
};

export default Login;