import React, { useEffect, useRef } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000"); // replace later with Render backend URL

function VideoCall() {
  const localVideo = useRef(null);

  useEffect(() => {
    async function setupMedia() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        localVideo.current.srcObject = stream;
      } catch (err) {
        console.error("Error accessing media devices:", err);
      }
    }
    setupMedia();
  }, []);

  return (
    <div>
      <video ref={localVideo} autoPlay playsInline muted />
      <p>Connected to backend via socket.io</p>
    </div>
  );
}

export default VideoCall;
