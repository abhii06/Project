import { io } from "socket.io-client";
import config from '../config';

const apiUrl = config.DP_CHAT_SERVICE_URL;

console.log('CHAT_SERVICE_URL', apiUrl);

const socket = io(apiUrl);

socket.on("connect", () => {
  console.log("Socket connected:", socket.id);
});

socket.on("connect_error", (error) => {
  console.error("Connection error:", error);
});

export const videoStreaming = (stream) => {
  socket.emit("videoStream", stream);
};

export const audioStreamingtest = (audioBlob) => {
  console.log("cath-audio-buffer : ", audioBlob);
  socket.emit("cath-audio-buffer", audioBlob);
};

export const audioStreaming = (stream) => {
  console.log("audioStreaming : ", stream);
  socket.emit("audioData", stream);
};

export const startRecording = (callback) => {
  socket.emit("startRecording");
  socket.on("response", (response) => {
    console.log("response : ", response);
    callback(response);
  });
};

export const stopRecording = () => {
  socket.emit("stopRecording");
};

// export const stopRecording = (transcription) => {
//   socket.emit("stopRecording", transcription)
// }

export const gettranscribe = (data) => {
  console.log("calling transcribe gettranscribe: ", data);
  socket.emit("transcribe", data);
};

socket.on("audioChunk", (chunk) => {
  playAudioChunk(chunk);
});

socket.on("audioEnd", () => {
  endAudioPlayback();
});

let audioContext;
let source = null;
let audioChunks = [];

const playAudioChunk = (chunk) => {
  if (!audioContext) {
    audioContext = new AudioContext();
  }

  audioChunks.push(chunk);
};

const endAudioPlayback = () => {
  if (!audioContext) return;

  const blob = new Blob(audioChunks, { type: "audio/mp3" });
  const reader = new FileReader();
  reader.readAsArrayBuffer(blob);
  reader.onloadend = () => {
    audioContext.decodeAudioData(reader.result, (buffer) => {
      if (source) {
        source.stop();
      }

      source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      source.start(0);
    });
  };

  audioChunks = [];
};

