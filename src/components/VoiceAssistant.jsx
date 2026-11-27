
import { useEffect, useRef, useState } from "react";

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [status, setStatus] = useState("Ready to assist");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  const peerRef = useRef(null);
  const channelRef = useRef(null);
  const streamRef = useRef(null);
  const audioRef = useRef(null);
  const messagesEndRef = useRef(null);
  const connectedRef = useRef(false);

  function addMessage(role, text) {
    if (!text?.trim()) return;

    setMessages((previous) => [
      ...previous,
      { role, text: text.trim() }
    ]);
  }

  async function endCall() {
    connectedRef.current = false;

    if (channelRef.current) {
      channelRef.current.close();
      channelRef.current = null;
    }

    if (peerRef.current) {
      peerRef.current.close();
      peerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.srcObject = null;
    }

    setIsConnected(false);
    setIsMuted(false);
    setStatus("Ready to assist");
  }

  async function startCall() {
    if (connectedRef.current) return;

    setError("");
    setMessages([]);
    setStatus("Connecting to MEDHA KRUTHI AI...");

    try {
      // 1. Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      streamRef.current = stream;

      // 2. Get a temporary secure OpenAI session token
      const tokenResponse = await fetch("/api/realtime-token", {
        method: "POST"
      });

      const tokenData = await tokenResponse.json();

      if (!tokenResponse.ok) {
        throw new Error(
          tokenData.error || "Unable to connect to the AI service."
        );
      }

      if (!tokenData.value) {
        throw new Error("The AI session token was not received.");
      }

      // 3. Create WebRTC connection
      const peer = new RTCPeerConnection();
      peerRef.current = peer;

      // 4. Receive AI voice audio
      peer.ontrack = (event) => {
        if (audioRef.current) {
          audioRef.current.srcObject = event.streams[0];
          audioRef.current.play().catch(() => {
            setError("Please allow audio playback in your browser.");
          });
        }
      };

      // 5. Send microphone audio to AI
      stream.getTracks().forEach((track) => {
        peer.addTrack(track, stream);
      });

      // 6. Create event channel
      const channel = peer.createDataChannel("oai-events");
      channelRef.current = channel;

      channel.onopen = () => {
        setIsConnected(true);
        connectedRef.current = true;
        setStatus("Listening");

        // Ask the AI to greet the visitor
        channel.send(
          JSON.stringify({
            type: "response.create",
            response: {
              output_modalities: ["audio"],
              instructions:
                "Greet the visitor warmly as the MEDHA KRUTHI INNOVATIONS AI assistant. Introduce yourself briefly and ask how you can help. Speak naturally in a friendly way. Use English initially, but adapt to the visitor's language."
            }
          })
        );
      };

      channel.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          switch (data.type) {
            case "input_audio_buffer.speech_started":
              setStatus("Listening");
              break;

            case "input_audio_buffer.speech_stopped":
              setStatus("Thinking");
              break;

            case "response.created":
              setStatus("Thinking");
              break;

            case "response.output_audio.delta":
              setStatus("Speaking");
              break;

            case "conversation.item.input_audio_transcription.completed":
              addMessage("You", data.transcript);
              break;

            case "response.output_audio_transcript.delta":
              setStatus("Speaking");
              setMessages((previous) => {
                const updated = [...previous];
                const last = updated[updated.length - 1];

                if (last?.role === "AI") {
                  updated[updated.length - 1] = {
                    ...last,
                    text: last.text + data.delta
                  };
                } else {
                  updated.push({
                    role: "AI",
                    text: data.delta
                  });
                }

                return updated;
              });
              break;

            case "response.done":
              setStatus("Listening");
              break;

            case "error":
              setError(
                data.error?.message || "Something went wrong with the AI."
              );
              break;

            default:
              break;
          }
        } catch (err) {
          console.error("AI event error:", err);
        }
      };

      channel.onerror = () => {
        setError("The AI connection encountered an error.");
      };

      // 7. Create WebRTC offer
      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);

      // 8. Connect securely using the temporary token
      const realtimeResponse = await fetch(
        "https://api.openai.com/v1/realtime/calls",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${tokenData.value}`,
            "Content-Type": "application/sdp"
          },
          body: offer.sdp
        }
      );

      if (!realtimeResponse.ok) {
        const errorText = await realtimeResponse.text();
        throw new Error(
          `Realtime connection failed: ${errorText}`
        );
      }

      const answerSdp = await realtimeResponse.text();

      await peer.setRemoteDescription({
        type: "answer",
        sdp: answerSdp
      });

    } catch (err) {
      console.error("Voice assistant error:", err);

      setError(err.message || "Unable to start the AI voice assistant.");
      await endCall();
    }
  }

  function toggleMute() {
    if (!streamRef.current) return;

    const nextMuted = !isMuted;

    streamRef.current.getAudioTracks().forEach((track) => {
      track.enabled = !nextMuted;
    });

    setIsMuted(nextMuted);
  }

  function closeAssistant() {
    endCall();
    setIsOpen(false);
    setError("");
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  useEffect(() => {
    return () => {
      connectedRef.current = false;

      channelRef.current?.close();
      peerRef.current?.close();

      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });

      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.srcObject = null;
      }
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} autoPlay playsInline />

      {!isOpen && (
        <button
          className="live-ai-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open MEDHA KRUTHI AI voice assistant"
        >
          <span className="live-ai-launcher-icon">✦</span>
          <span>Talk to AI</span>
        </button>
      )}

      {isOpen && (
        <section className="live-ai-panel">
          <header className="live-ai-header">
            <div>
              <div className="live-ai-brand">MEDHA KRUTHI</div>
              <div className="live-ai-subtitle">
                REAL-TIME AI VOICE ASSISTANT
              </div>
            </div>

            <button
              className="live-ai-close"
              onClick={closeAssistant}
              aria-label="Close assistant"
            >
              ×
            </button>
          </header>

          <div className="live-ai-main">
            <div className={`live-ai-orb ${
              status === "Speaking" ? "speaking" : ""
            }`}>
              <span>✦</span>
            </div>

            <h3>Your AI Assistant</h3>

            <p className="live-ai-status">
              {status}
            </p>

            <div className="live-ai-transcript">
              {messages.length === 0 ? (
                <p className="live-ai-empty">
                  Start a conversation. Ask me anything about
                  MEDHA KRUTHI INNOVATIONS.
                </p>
              ) : (
                messages.map((message, index) => (
                  <div
                    className={`live-ai-message ${
                      message.role === "You" ? "user" : "assistant"
                    }`}
                    key={index}
                  >
                    <strong>{message.role}</strong>
                    <p>{message.text}</p>
                  </div>
                ))
              )}

              <div ref={messagesEndRef} />
            </div>

            {error && (
              <div className="live-ai-error">
                {error}
              </div>
            )}

            <div className="live-ai-controls">
              {!isConnected ? (
                <button
                  className="live-ai-start"
                  onClick={startCall}
                >
                  <span>🎙</span> Start Voice Conversation
                </button>
              ) : (
                <>
                  <button
                    className="live-ai-mute"
                    onClick={toggleMute}
                  >
                    {isMuted ? "🔇 Unmute" : "🎙 Mute"}
                  </button>

                  <button
                    className="live-ai-end"
                    onClick={endCall}
                  >
                    End Conversation
                  </button>
                </>
              )}
            </div>

            <p className="live-ai-footer">
              DREAM • DEVELOP • TRANSFORM
            </p>
          </div>
        </section>
      )}
    </>
  );
}
