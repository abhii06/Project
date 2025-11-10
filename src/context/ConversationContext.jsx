import { createContext, useContext, useEffect, useState, useRef } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import io from "socket.io-client";
import { stopVoice, textToVoiceService } from "../services/textToSpeechService";
import convertMarkdownToText from "../utils/convertMarkdownToText";
import { useSelector } from "react-redux";
import { nanoid } from "nanoid";
import { store } from "../store/store";

const ConversationContext = createContext();

// Declare socket globally within the component scope
let requestId = nanoid(4);
let socket;
let newRequestId = 0;
const chatUrl = import.meta.env.VITE_CHAT_SERVICE_URL;
let ws = null;
let reconnectInterval = 3000; // milliseconds
let reconnectTimeout = null;

const ConversationManager = ({ children }) => {
  const isUserCalling = useRef(false);
  const isChatbotSpeaking = useRef(false);
  const vendorName = "Apollo";
  const [isBobSpeaking, setIsBobSpeaking] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const isLoggedIn = useSelector((state) => state?.auth?.isLoggedIn);
  const [userSpeechSynthesis, setUserSpeechSynthesis] = useState(
    window.speechSynthesis
  );
  const [messages, setMessages] = useState([]);
  const [currentTranscript, setCurrentTranscript] = useState({});
  // Initialized as empty array
  const [threadId, setThreadId] = useState(null);
  const [state, setState] = useState("idle");
  const [btnName, setBtnName] = useState("mic");
  const [listningState, setListningState] = useState(false);
  const [transcriptState, setTranscriptState] = useState("");
  const { listening, transcript, resetTranscript } = useSpeechRecognition();
  const [isSmallUI, setIsSmallUI] = useState(false);
  const [setup, setSetup] = useState(null);
  const [responseObject, setResponseObject] = useState(null);
  const [prevSetup, setPrevSetup] = useState("");
  const [flowId, setFlowId] = useState(10);
  const [destinationId, setDestinationId] = useState(null);
  const [aiResponse, setAIResponse] = useState(null);
  const streamRef = useRef(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  // verify patient states
  const [aiMessage, setAiMessage] = useState("");
  const [pageFunctions, setPageFunctions] = useState({});
  const requestCounter = useRef(0);
  const [isContinuousListening, setIsContinuousListening] = useState(true);
  // Store the override value for the current response
  const currentResponseListeningOverride = useRef(null);
  const [mapPointsNames, setMapPointsNames] = useState([]);
  const keyboardRef = useRef(null);
  const [currentFlowStates, setCurrentFlowStates] = useState(null);
  const reduxStates = store.getState();

  const resetRequestId = () => {
    requestId = nanoid(4);
    requestCounter.current = nanoid(4);
  };

  const addMessage = (message, sender) => {
    setMessages((prev) => [...prev, { message, sender }]);
  };
  // console.log("flow------", flowId);

const handleSend = (message) => {
    if (!message.trim()) {
      console.log('Empty message ignored');
      return; // Do nothing for empty messages
    }
  
    setState("processing");
    userStopSpeaking();
    addMessage(message, 'user');
    // console.log('handleSend', message);
    
    socket.emit('textInput', { transcribedText: message, threadId });
  };

  // Function to set continuous listening for a single response
  const setTemporaryContinuousListening = (value) => {
    console.log("Setting temporary continuous listening to:", value);
    currentResponseListeningOverride.current = value;
  };

  const cancelOngoingResponse = () => {
    console.log("Cancelling pending response");
    requestId = ++requestCounter.current;
    // setState("idle");
  };


  const socketManager = (soketpath, extraHeader) => {
    const apiUrl = "https://heyalpha-dev.alphadroid.dev";
    setUserSpeechSynthesis(window.speechSynthesis);

    if (window.speechSynthesis) {
      socket = io(apiUrl, {
        path: soketpath,
        extraHeaders: {
          authorization: extraHeader.token,
          xUserLocation: extraHeader.location,
        },
      });

      socket.on("connect", () => {
        console.log("Socket connected:", socket.id);
      });

      socket.on("textResponse", ({ text, newThreadId }) => {
        console.log('textResponse', JSON.parse(text));
        let message = JSON.parse(text);
        setAIResponse(message);
        setAiMessage(message.message);
        if (newThreadId) setThreadId(newThreadId);
        addMessage(message.message, "assistant");
        let user = { message: message.message, sender: "assistant" };
        // if(rdd.isIOS){
        //   // console.log('isIos and chatBotSpeak');
        //   setState("idle")
        //   setBtnName("play");
        //   setCurrentTranscript(user);
        // }
        //   else{
        chatBotSpeak(user);
      });

      socket.on("disconnect", () => {
        // console.log('Socket disconnected ttt');
        resetTranscript();
        setState("idle");
      });
    }
  };

  function socketDisconnect() {
    if (socket !== null) {
      socket.disconnect();
      socket = null;
      setState("idle");
      hangUp();
      console.log("Socket disconnected");
    }
  }

  const chatBotSpeak = async (user) => {
    stopCurrentAudio();
    // console.log("mmmmm", user);
    let message = user.message;
    let sender = user.sender;
    console.log("chatBotSpeak", message);
    if (isChatbotSpeaking.current || !userSpeechSynthesis) {
      console.warn("SpeechSynthesis is not ready yet.");
      return;
    }

    console.log("chatBotSpeak using textToVoiceService");
    textToVoiceService(
      convertMarkdownToText(message),
      handleChatbotSpeechEnd,
      handleStartPlayingAudio
    );
  };

  const handleStartPlayingAudio = () => {
    setState("speaking");
    setIsAudioPlaying(true);
  };

  const conveyMessage = async (message, continuousListening = false) => {
    stopVoice();
    console.log("chatBotSpeak", message);
    if (isChatbotSpeaking.current || !userSpeechSynthesis) {
      console.warn("SpeechSynthesis is not ready yet.");
      return;
    }
    const handleChatbotSpeechEnd = () => {
      setIsBobSpeaking(false);
      setIsAudioPlaying(false);
      if (continuousListening) {
        userSpeak();
      } else {
        setState("idle");
      }
    };

    setState("speaking");
    await textToVoiceService(
      convertMarkdownToText(message),
      handleChatbotSpeechEnd,
      handleStartPlayingAudio
    );
  };

  const handleChatbotSpeechStart = () => {
    SpeechRecognition.stopListening();
    isChatbotSpeaking.current = true;
    setState("speaking");

    setIsBobSpeaking(true);
  };

  const handleChatbotSpeechEnd = () => {
    //responsiveVoice.cancel();
    console.log("handleChatbotSpeechEnd", isUserCalling.current);
    console.log("Current override:", currentResponseListeningOverride.current);

    isChatbotSpeaking.current = false;
    setState("idle");
    setIsBobSpeaking(false);
    setIsAudioPlaying(false);

    // Check if there's an override for this specific response
    const shouldListen =
      currentResponseListeningOverride.current !== null
        ? currentResponseListeningOverride.current
        : isContinuousListening;

    console.log("Should continue listening:", shouldListen);

    // Reset the override after using it
    currentResponseListeningOverride.current = null;

    // Start listening again if needed
    if (shouldListen) {
      userSpeak();
    }
  };

  const userSpeak = async () => {
    console.log("userSpeak");
    setState("recording");

    if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
      addMessage(
        "Speech Recognition not supported in your browser.",
        "assistant"
      );
      console.warn("Speech Recognition not supported in your browser.");
      return;
    }

    // Start listening immediately
    isUserCalling.current = true;
    setIsCalling(true);

    await SpeechRecognition.startListening({
      continuous: true,
      interimResults: true,
    });
  };

  const userStopSpeaking = async () => {
    console.log("userStopSpeaking");
    await SpeechRecognition.stopListening();
    setState("processing");

    // if (transcript.trim()) {
    //  // handleSend(transcript);
    //   resetTranscript();
    // }
  };

  const userCall = () => {
    // console.log("userCall");

    // if (!SpeechRecognition.browserSupportsSpeechRecognition()) {
    //   addMessage(
    //     "Speech Recognition not supported in your browser.",
    //     "assistant"
    //   );
    //   console.warn("Speech Recognition not supported in your browser.");
    //   return;
    // }

    // // Start listening immediately
    // isUserCalling.current = true;
    // setIsCalling(true);

    //   const welcomeMessage = "hi";
    //   //const welcomeMessage = How may I assist you?;
    //  // addMessage(welcomeMessage, 'assistant');
    //   console.log('userCall', welcomeMessage);
    //   let staticMessage={message:welcomeMessage,sender:'static'};
    //   chatBotSpeak(staticMessage);

    userSpeak();
  };

  const resetConversation = () => {
    setMessages([
      {
        message: `Welcome to ${vendorName}. How may I assist you?`,
        sender: "assiatsnt",
      },
    ]);
  };

  const stopCurrentAudio = async () => {
    await SpeechRecognition.abortListening();
    // setState("idle");
    if (userSpeechSynthesis && userSpeechSynthesis.speaking) {
      userSpeechSynthesis.cancel();
      console.log("Speech synthesis stopped");
    }
    // SpeechRecognition.stopListening();
  };

  const stopRecording = async () => {
    console.log("stopRecording");
    setState("idle");
    await SpeechRecognition.abortListening();
    isUserCalling.current = false;
    setIsCalling(false);
    if (isChatbotSpeaking.current) userSpeechSynthesis.cancel();
  };

  const hangUp = () => {
    console.log("hangUp");
    setState("idle");
    SpeechRecognition.stopListening();
    setTranscriptState("");
    resetConversation();
    isUserCalling.current = false;
    setIsCalling(false);

    if (isChatbotSpeaking.current) userSpeechSynthesis.cancel();
  };

  let stream = null;
  const startCamera = async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true });
      return stream;
    } catch (err) {
      console.error("Camera error:", err);
      return null;
    }
  };

  const stopCamera = () => {
    console.log("stream", stream);
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      console.log("Camera stopped");
      stream = null;
    }
  };

  useEffect(() => {
    setListningState(listening);
    setTranscriptState(transcript);
  }, [listening, transcript]);

  const lastTranscriptRef = useRef("");
  const silenceTimerRef = useRef(null);

  useEffect(() => {
    if (state !== "recording") return;

    if (transcript !== lastTranscriptRef.current || transcript === "") {
      // Transcript changed → user is speaking
      lastTranscriptRef.current = transcript;

      // Reset silence timer
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = setTimeout(
        () => {
          console.log("3s silence detected → stop listening & send");
          // SpeechRecognition.abortListening();
          stopRecording();
          handleSend(convertMarkdownToText(transcript));
          resetTranscript();
        },
        transcript ? 2000 : 5000
      );
    }
  }, [transcript, state]);

  return (
    <ConversationContext.Provider
      value={{
        aiResponse,
        userCall,
        userSpeak,
        userStopSpeaking,
        isCalling,
        threadId,
        setState,
        currentTranscript,
        state,
        btnName,
        setBtnName,
        resetTranscript,
        hangUp,
        handleSend,
        socketManager,
        socketDisconnect,
        messages,
        chatBotSpeak,
        conveyMessage,
        isChatbotSpeaking: isBobSpeaking,
        isSmallUI,
        setIsSmallUI,
        setup,
        setSetup,
        prevSetup,
        setPrevSetup,
        responseObject,
        setResponseObject,
        flowId,
        setFlowId,
        destinationId,
        setDestinationId,
        startCamera,
        stopCamera,
        stopCurrentAudio,
        stopRecording,
        isAudioPlaying,
        setIsAudioPlaying,
        resetRequestId,
        isContinuousListening,
        setIsContinuousListening,
        setTemporaryContinuousListening,
        keyboardRef,
        setMapPointsNames,
        mapPointsNames,
        currentFlowStates,
        setCurrentFlowStates,
        aiMessage,
        setAiMessage,
      }}
    >
      {children}
    </ConversationContext.Provider>
  );
};

export const useConversationManager = () => {
  const context = useContext(ConversationContext);
  if (!context)
    throw new Error(
      "useConversationManager must be used within a ConversationManager"
    );
  return context;
};

export default ConversationManager;
