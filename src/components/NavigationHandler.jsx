// NavigationHandler.js
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useConversationManager } from "../context/ConversationContext";
import { useDispatch } from "react-redux";
import { setNavigator } from "../../navigation";

const NavigationHandler = () => {
  const navigate = useNavigate();
  const { aiResponse, flowId, setFlowId, setIsSmallUI } =
    useConversationManager();

  useEffect(() => {
    setNavigator(navigate);
  }, [aiResponse]);

  useEffect(() => {
    if (aiResponse?.flowId) {
      const flow_Id = aiResponse.flowId;
      if (flow_Id !== flowId) {
        setFlowId(flow_Id);
      }
    }
  }, [aiResponse]);

  useEffect(() => {
    if (flowId !== 10) {
      console.log("Current Flow ID:", flowId);
      setIsSmallUI(false);
    } else {
      setIsSmallUI(false);
    }
  }, [flowId]);

  return null;
};

export default NavigationHandler;
