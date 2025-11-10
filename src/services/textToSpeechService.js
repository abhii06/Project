// // textToVoiceService.js
// let currentAudio = null; // Global variable to store the current audio object

// const logCurrentTime = (text) => {
//   const now = new Date();
//   const hours = String(now.getHours()).padStart(2, "0");
//   const minutes = String(now.getMinutes()).padStart(2, "0");
//   const seconds = String(now.getSeconds()).padStart(2, "0");
//   console.log(`${text} - ${hours}:${minutes}:${seconds}`);
// };

// async function googleTextToSpeech(text, onEndCallback) {
//   console.log("textToVoiceService called with text:", text);
//   logCurrentTime("google text to speech call made");
//   try {
//     const apiKey = getGoogleApiKey();
//     if (!apiKey || !text) return;

//     const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

//     const data = {
//       input: {
//         text: text,
//       },
//       voice: {
//         languageCode: "en-IN",
//         name: "en-IN-Neural2-D",
//         ssmlGender: "FEMALE",
//       },
//       audioConfig: {
//         audioEncoding: "MP3",
//         speakingRate: 1.18,
//       },
//     };

//     const response = await fetch(url, {
//       method: "POST",
//       body: JSON.stringify(data),
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       throw new Error(`Google Text-to-Speech API request failed: ${errorText}`);
//     }

//     const responseJson = await response.json();
//     const audioBlob = toBlob(responseJson.audioContent, "audio/mpeg");
//     return audioBlob;
//   } catch (error) {
//     console.error("Error in googleTextToSpeech:", error);
//     throw new Error(error);
//   }
// }

// function getGoogleApiKey() {
//   // Replace with your actual logic to get the Google API key
//   return "AIzaSyA47ImxT_O6wU6SdKUB4RHkK4xWA28NJH4";
// }

// function toBlob(base64, mimeType) {
//   const binary = atob(base64.replace(/\s/g, ""));
//   const len = binary.length;
//   const buffer = new ArrayBuffer(len);
//   const view = new Uint8Array(buffer);
//   for (let i = 0; i < len; i++) {
//     view[i] = binary.charCodeAt(i);
//   }
//   return new Blob([view], { type: mimeType });
// }

// export async function textToVoiceService(text, onEndCallback, onStartPlaying) {
//   try {
//     const audioBlob = await googleTextToSpeech(text);
//     const audioUrl = URL.createObjectURL(audioBlob);

//     // Stop any previously playing audio
//     if (currentAudio) {
//       currentAudio.pause();
//       currentAudio.currentTime = 0; // Reset the audio to the beginning
//       currentAudio = null;
//     }
//     const audio = new Audio(audioUrl);
//     currentAudio = audio; // Store the audio object globally

//     logCurrentTime("google voice playing");
//     // Ensure the onEndCallback is properly checked and used
//     onStartPlaying();
//     if (typeof onEndCallback === "function") {
//       audio.onended = () => {
//         console.log("Audio finished playing.");
//         onEndCallback(); // Call the callback when audio ends
//       };
//     }
//     audio.play();
//   } catch (error) {
//     console.error("Error:", error);
//     if (onEndCallback) {
//       onEndCallback(); // Ensure callback is called even on error
//     }
//   }
// }

// // Function to stop the current audio
// export const stopVoice = async () => {
//   if (currentAudio) {
//     currentAudio.pause(); // Pause the audio
//     currentAudio.currentTime = 0; // Reset the audio to the beginning
//     logCurrentTime("voice stopped");
//     currentAudio = null; // Clear the audio reference
//   }
// };

let currentAudio = null;
let speechQueue = [];
let isProcessingQueue = false;

const logCurrentTime = (text) => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  console.log(`${text} - ${hours}:${minutes}:${seconds}`);
};

async function googleTextToSpeech(text) {
  console.log("textToVoiceService called with text:", text);
  logCurrentTime("google text to speech call made");
  try {
    const apiKey = import.meta.env.VITE_GOOGLE_STT_API_KEY;
    if (!apiKey || !text) return;

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
    const data = {
      input: { text },
      voice: {
        languageCode: "hi-IN",
        name: "hi-IN-Chirp3-HD-Zubenelgenubi",
        ssmlGender: "MALE",
      },
      audioConfig: {
        audioEncoding: "MP3",
        speakingRate: 1,
      },
    };

    const response = await fetch(url, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Google Text-to-Speech API request failed: ${errorText}`);
    }

    const responseJson = await response.json();
    return toBlob(responseJson.audioContent, "audio/mpeg");
  } catch (error) {
    console.error("Error in googleTextToSpeech:", error);
    throw error;
  }
}

function toBlob(base64, mimeType) {
  const binary = atob(base64.replace(/\s/g, ""));
  const buffer = new ArrayBuffer(binary.length);
  const view = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    view[i] = binary.charCodeAt(i);
  }
  return new Blob([view], { type: mimeType });
}

async function playText(text, onStartPlaying) {
  const audioBlob = await googleTextToSpeech(text);
  console.log("audioBlob", audioBlob);
  const audioUrl = URL.createObjectURL(audioBlob);

  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }

  const audio = new Audio(audioUrl);
  currentAudio = audio;

  logCurrentTime("google voice playing");
  if (onStartPlaying) onStartPlaying();
  return new Promise((resolve) => {
    audio.onended = () => {
      console.log("Audio finished playing.");
      resolve();
    };
    audio.play();
  });
}

// Queue processing logic
async function processSpeechQueue(onStartPlaying, onEndCallback) {
  if (isProcessingQueue) return;
  isProcessingQueue = true;

  while (speechQueue.length > 0) {
    const text = speechQueue.shift();
    await playText(text, onStartPlaying);
  }

  isProcessingQueue = false;
  if (typeof onEndCallback === "function") {
    logCurrentTime("All audio finished");
    onEndCallback();
  }
}

// Public service function: accepts single or multiple texts
export async function textToVoiceService(
  textOrArray,
  onEndCallback,
  onStartPlaying
) {
  const texts = Array.isArray(textOrArray) ? textOrArray : [textOrArray];
  speechQueue.push(...texts);
  processSpeechQueue(onStartPlaying, onEndCallback);
}

// Stop audio
export const stopVoice = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    logCurrentTime("voice stopped");
    currentAudio = null;
  }
  speechQueue = [];
  isProcessingQueue = false;
};
