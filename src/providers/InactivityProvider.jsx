import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { InactivityContext } from "../context/InactivityContext";
import { useConversationManager } from "../context/ConversationContext";

export const InactivityProvider = ({ timeout = 60000, children }) => {
  const location = useLocation();
  const { state, flowId, setFlowId } = useConversationManager();

  const [countdown, setCountdown] = useState(null);
  const timerRef = useRef(null);
  const intervalRef = useRef(null);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const triggerFlowChange = () => {
    // Only set if not already 10
    if (flowId !== 10) {
      setFlowId(10);
    }
  };

  const clearTimers = () => {
    clearTimeout(timerRef.current);
    clearInterval(intervalRef.current);
  };

  const resetTimer = () => {
    // ✅ Don’t start if flowId is already 10 or we already triggered
    if (flowId === 10 || hasTriggered) return;

    if (!hasInteracted) setHasInteracted(true);

    clearTimers();
    setCountdown(null);

    timerRef.current = setTimeout(() => {
      let remaining = 10;
      setCountdown(remaining);

      intervalRef.current = setInterval(() => {
        remaining -= 1;
        setCountdown(remaining);

        if (remaining <= 0) {
          clearTimers();
          setCountdown(null);
          setHasTriggered(true);
          triggerFlowChange();
        }
      }, 1000);
    }, timeout - 10000);
  };

  const startIdleTimer = () => {
    if (hasTriggered || flowId === 10) return;
    if (state === "idle") resetTimer();
  };

  // Listen for user activity
  useEffect(() => {
    const events = ["mousemove", "keydown", "scroll", "touchstart"];
    const handleActivity = () => resetTimer();

    events.forEach((e) => window.addEventListener(e, handleActivity));
    return () => {
      clearTimers();
      events.forEach((e) => window.removeEventListener(e, handleActivity));
    };
  }, [timeout, hasTriggered, state, flowId]);

  // Conversation state changes
  useEffect(() => {
    const isActive =
      state === "listening" || state === "processing" || state === "speaking";

    if (isActive) resetTimer();
    else if (state === "idle") startIdleTimer();
  }, [state, flowId]);

  // Route changes reset the cycle
  useEffect(() => {
    setHasTriggered(false);
    setHasInteracted(false);
    resetTimer();
  }, [location.pathname, flowId]);

  // ✅ Restart timer whenever flowId changes to a non-10 value
  useEffect(() => {
    if (flowId !== 10) {
      setHasTriggered(false);
      setHasInteracted(false);
      resetTimer();
    } else {
      // If it’s 10, stop and clear everything
      clearTimers();
      setCountdown(null);
    }
  }, [flowId]);

  return (
    <InactivityContext.Provider value={{ countdown, resetTimer }}>
      {children}
    </InactivityContext.Provider>
  );
};
