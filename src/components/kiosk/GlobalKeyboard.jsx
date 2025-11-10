import React, { useState, useEffect, useRef } from "react";
import Keyboard from "react-simple-keyboard";
import "react-simple-keyboard/build/css/index.css";
import Drawer from "@mui/material/Drawer";
import { useDispatch } from "react-redux";
import { IconButton, Stack } from "@mui/material";
import { ArrowDownward, KeyboardArrowDown } from "@mui/icons-material";

const GlobalKeyboard = () => {
  const [showKeyboardContent, setShowKeyboardContent] = useState(false);
  const [layoutName, setLayoutName] = useState("default");
  const focusedInputRef = useRef(null);
  const keyboardWrapperRef = useRef(null);
  const keyboardRef = useRef(null);
  const dispatch = useDispatch();
  const lastKeyPressTime = useRef(0);
  const keyCooldown = 150; // milliseconds

  useEffect(() => {
    const handleFocusIn = (event) => {
      const target = event.target;
      if (target.tagName === "INPUT" && target.type !== "checkbox") {
        focusedInputRef.current = target;
        keyboardRef.current?.setInput(target.value || "");
        setTimeout(() => setShowKeyboardContent(true), 100);
      }
    };

    const handleFocusOut = () => {
      setTimeout(() => {
        const active = document.activeElement;
        const isInput = active && active.tagName === "INPUT";
        const isInsideKeyboard = keyboardWrapperRef.current?.contains(active);

        if (!isInput && !isInsideKeyboard) {
          setShowKeyboardContent(false);
          focusedInputRef.current = null;
        }
      }, 150);
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  // const handleChange = (input, button = null) => {
  //   const focusedInput = focusedInputRef.current;
  //   if (!focusedInput) return;

  //   const fieldName = focusedInput.name;
  //   let newValue = input;

  //   if (fieldName === "phone") {
  //     // Ensure only one +91 prefix
  //     if (!newValue.startsWith("+91")) {
  //       newValue = `+91${newValue.replace(/^(\+91)*/, "")}`;
  //     } else {
  //       newValue = `+91${newValue.replace(/^(\+91)*/, "")}`;
  //     }
  //   }

  //   if (fieldName !== "country") {
  //     dispatch(updateField({ field: fieldName, value: newValue }));
  //   }

  //   focusedInput.value = newValue;
  //   const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
  //     window.HTMLInputElement.prototype,
  //     "value"
  //   )?.set;
  //   nativeInputValueSetter?.call(focusedInput, newValue);

  //   const ev = new Event("input", { bubbles: true });
  //   focusedInput.dispatchEvent(ev);

  //   if (fieldName === "otp") {
  //     const inputs = Array.from(document.querySelectorAll('input[name="otp"]'));
  //     const currentIndex = inputs.findIndex((el) => el === focusedInput);

  //     if (currentIndex !== -1 && currentIndex < inputs.length) {
  //       // Set only the latest character typed
  //       focusedInput.value = newValue;
  //       focusedInput.dispatchEvent(new Event("input", { bubbles: true }));

  //       // Move focus to next input
  //       const nextInput = inputs[currentIndex + 1];
  //       nextInput?.focus();
  //     }

  //     return; // Don't dispatch to Redux for OTP digit inputs
  //   }
  // };

  const handleChange = (newChar) => {
    const focusedInput = focusedInputRef.current;
    if (!focusedInput) return;

    // Get current value
    const currentValue = focusedInput.value || "";

    // Compute new value
    const newValue =
      newChar === "Backspace"
        ? currentValue.slice(0, -1)
        : currentValue + newChar;

    // Use native setter so React picks up the change
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )?.set;
    nativeInputValueSetter?.call(focusedInput, newValue);

    // Fire input event (triggers onChange in React/MUI/Formik)
    const inputEvent = new Event("input", { bubbles: true });
    focusedInput.dispatchEvent(inputEvent);

    // Optional: simulate keydown if your logic depends on it
    // const keydownEvent = new KeyboardEvent("keydown", { key: newChar });
    // focusedInput.dispatchEvent(keydownEvent);
  };

  const onKeyPress = (button) => {
    const now = Date.now();
    if (now - lastKeyPressTime.current < keyCooldown) return;
    lastKeyPressTime.current = now;
    const focusedInput = focusedInputRef.current;
    if (!focusedInput) return;

    let currentValue = focusedInput.value || "";

    // Handle special buttons
    if (button === "{bksp}") {
      currentValue = currentValue.slice(0, -1);
    } else if (button === "{space}") {
      currentValue = currentValue + " ";
    } else if (button === "{enter}") {
      focusedInput.blur();
      return;
    } else if (button === "{shift}") {
      setLayoutName((prev) => (prev === "default" ? "shift" : "default"));
      return;
    } else if (button.startsWith("{") && button.endsWith("}")) {
      // Ignore unknown special keys
      return;
    } else {
      // Regular character
      currentValue += button;
    }

    // Use native setter to set input value so Formik/MUI reacts
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )?.set;
    nativeInputValueSetter?.call(focusedInput, currentValue);

    // Fire input event to trigger React/Formik updates
    focusedInput.dispatchEvent(new Event("input", { bubbles: true }));

    // Also update the keyboard's internal value
    keyboardRef.current?.setInput(currentValue);
  };

  // const onKeyPress = (button) => {
  //   const focusedInput = focusedInputRef.current;
  //   if (!focusedInput) return;

  //   const fieldName = focusedInput.name;
  //   let currentValue = focusedInput.value || "";
  //   const cursorPos = focusedInput.selectionStart || currentValue.length;

  //   if (button === "{enter}") {
  //     focusedInput.blur();
  //   } else if (button === "{shift}") {
  //     setLayoutName((prev) => (prev === "default" ? "shift" : "default"));
  //   } else if (button === "{bksp}") {
  //     if (fieldName === "otp") {
  //       const inputs = Array.from(
  //         document.querySelectorAll('input[name="otp"]')
  //       );
  //       const currentIndex = inputs.findIndex((el) => el === focusedInput);

  //       if (currentValue.length === 0 && currentIndex > 0) {
  //         const prevInput = inputs[currentIndex - 1];
  //         prevInput.value = "";
  //         prevInput.focus();
  //         prevInput.dispatchEvent(new Event("input", { bubbles: true }));
  //       } else {
  //         focusedInput.value = "";
  //         focusedInput.dispatchEvent(new Event("input", { bubbles: true }));
  //       }

  //       keyboardRef.current?.setInput("");
  //       return;
  //     }

  //     // Keep your existing {bksp} handling for other fields
  //     if (cursorPos > 0) {
  //       let newValue =
  //         currentValue.slice(0, cursorPos - 1) + currentValue.slice(cursorPos);

  //       if (fieldName === "phone") {
  //         newValue = newValue.replace(/^(\+91)+/, ""); // remove all +91
  //         newValue = `+91${newValue}`; // add only one
  //       }

  //       focusedInput.value = newValue;
  //       focusedInput.setSelectionRange(cursorPos - 1, cursorPos - 1);
  //       if (fieldName !== "country") {
  //         dispatch(updateField({ field: fieldName, value: newValue }));
  //       }
  //       focusedInput.dispatchEvent(new Event("input", { bubbles: true }));
  //       keyboardRef.current?.setInput(newValue);
  //     }
  //   } else {
  //     // Regular character key
  //     const newValue =
  //       currentValue.slice(0, cursorPos) +
  //       button +
  //       currentValue.slice(cursorPos);

  //     let finalValue = newValue;
  //     if (fieldName === "phone") {
  //       finalValue = finalValue.replace(/^(\+91)*/, ""); // remove all +91
  //       finalValue = `+91${finalValue}`;
  //     }

  //     focusedInput.value = finalValue;
  //     focusedInput.setSelectionRange(cursorPos + 1, cursorPos + 1);
  //     if (fieldName !== "country") {
  //       dispatch(updateField({ field: fieldName, value: finalValue }));
  //     }
  //     // focusedInput.dispatchEvent(new Event("input", { bubbles: true }));
  //     keyboardRef.current?.setInput(finalValue);
  //   }
  // };

  useEffect(() => {
    const el = keyboardWrapperRef.current;
    if (el) {
      const preventBlur = (e) => e.preventDefault();
      el.addEventListener("mousedown", preventBlur, true);
      return () => el.removeEventListener("mousedown", preventBlur, true);
    }
  }, [showKeyboardContent]);

  return (
    <Drawer
      open={true}
      anchor="bottom"
      hideBackdrop
      variant="persistent"
      PaperProps={{
        sx: {
          zIndex: 99999,
          height: showKeyboardContent ? 300 : 0,
          overflow: "hidden",
          transition: "height 0.3s ease",
        },
      }}
    >
      <Stack
        style={{ width: "90%", margin: "8px auto" }}
        ref={keyboardWrapperRef}
      >
        {showKeyboardContent && (
          <Keyboard
            keyboardRef={(r) => (keyboardRef.current = r)}
            // onChange={handleChange}
            onKeyPress={onKeyPress}
            layoutName={layoutName}
            theme="hg-theme-default hg-theme-default-color"
          />
        )}
      </Stack>
      <IconButton sx={{ ml: "auto", mr: 6, border: "1px solid gray" }}>
        <KeyboardArrowDown />
      </IconButton>
    </Drawer>
  );
};

export default GlobalKeyboard;
