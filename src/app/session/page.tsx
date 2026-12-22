"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  VideoTrack,
  useRoomContext,
  useTracks,
  useParticipants,
} from "@livekit/components-react";
import type {
  TrackReference,
  TrackReferenceOrPlaceholder,
} from "@livekit/components-react";
import { RoomEvent, Track } from "livekit-client";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  Send,
  Code2,
  MessageCircle,
  PhoneOff,
  Copy,
  Loader2,
  Users,
  LogOut,
} from "lucide-react";
import "@livekit/components-styles";

type ChatMessage = {
  id: string;
  sender: string;
  text: string;
  time: string;
  mine: boolean;
};

function isPublishedTrack(
  track: TrackReferenceOrPlaceholder,
): track is TrackReference {
  return track.publication !== undefined;
}

const TOPIC = "techtutor-classroom";

function ClassroomWorkspace({
  roomName,
  role,
}: {
  roomName: string;
  role: "mentor" | "student";
}) {
  const room = useRoomContext();
  const router = useRouter();
  const participants = useParticipants();

  const tracks = useTracks([
    Track.Source.Camera,
    Track.Source.ScreenShare,
  ]) as TrackReferenceOrPlaceholder[];

  const publishedTracks = tracks.filter(isPublishedTrack);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");

  const [code, setCode] = useState(
    "// Welcome to TechTutor Live Coding\n\nfunction hello() {\n  console.log('Hello, TechTutor!');\n}\n\nhello();",
  );

  const [language, setLanguage] = useState("javascript");
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [sharing, setSharing] = useState(false);

  const [ending, setEnding] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const sendData = useCallback(
    async (payload: object) => {
      try {
        const data = new TextEncoder().encode(JSON.stringify(payload));

        await room.localParticipant.publishData(data, {
          reliable: true,
          topic: TOPIC,
        });
      } catch (error) {
        console.error("Unable to send classroom data:", error);
      }
    },
    [room],
  );

  useEffect(() => {
    const handleData = (
      payload: Uint8Array,
      participant: { identity: string; name?: string } | undefined,
      _kind: unknown,
      topic?: string,
    ) => {
      if (topic !== TOPIC) return;

      try {
        const data = JSON.parse(new TextDecoder().decode(payload));

        const sender =
          participant?.name || participant?.identity || "Participant";

        if (data.type === "chat") {
          setMessages((current) => [
            ...current,
            {
              id: `${Date.now()}-${Math.random()}`,
              sender,
              text: data.text,
              time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
              mine: participant?.identity === room.localParticipant.identity,
            },
          ]);
        }

        if (data.type === "code") {
          setCode(data.code);
          setLanguage(data.language || "javascript");
        }
      } catch (error) {
        console.error("Unable to read classroom message:", error);
      }
    };

    room.on(RoomEvent.DataReceived, handleData);

    return () => {
      room.off(RoomEvent.DataReceived, handleData);
    };
  }, [room]);

  const handleSendMessage = async () => {
    const text = messageInput.trim();
    if (!text) return;

    const message: ChatMessage = {
      id: `${Date.now()}-${Math.random()}`,
      sender: room.localParticipant.name || "You",
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      mine: true,
    };

    setMessages((current) => [...current, message]);
    setMessageInput("");

    await sendData({ type: "chat", text });
  };

  const handleCodeChange = (value: string) => {
    setCode(value);

    void sendData({
      type: "code",
      code: value,
      language,
    });
  };

  const handleLanguageChange = (value: string) => {
    setLanguage(value);

    void sendData({
      type: "code",
      code,
      language: value,
    });
  };

  const toggleMic = async () => {
    const next = !micOn;

    try {
      await room.localParticipant.setMicrophoneEnabled(next);
      setMicOn(next);
    } catch (error) {
      console.error("Microphone error:", error);
      alert(
        "Unable to change microphone settings. Please check microphone permissions.",
      );
    }
  };

  const toggleCamera = async () => {
    const next = !cameraOn;

    try {
      await room.localParticipant.setCameraEnabled(next);
      setCameraOn(next);
    } catch (error) {
      console.error("Camera error:", error);
      alert(
        "Unable to change camera settings. Please check camera permissions.",
      );
    }
  };

  const toggleScreenShare = async () => {
    const next = !sharing;

    try {
      await room.localParticipant.setScreenShareEnabled(next);
      setSharing(next);
    } catch (error) {
      console.error("Screen sharing error:", error);
      alert("Unable to change screen sharing settings.");
    }
  };

  const leaveRoom = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to leave the classroom?",
    );

    if (!confirmed) return;

    setLeaving(true);

    try {
      await room.disconnect();
      router.push("/dashboard");
    } catch (error) {
      console.error("Leave classroom error:", error);
      alert("Unable to leave the classroom.");
      setLeaving(false);
    }
  };

  const endClass = async () => {
    if (role !== "mentor") return;

    const confirmed = window.confirm(
      "End this class for both mentor and student? They will no longer be able to rejoin.",
    );

    if (!confirmed) return;

    setEnding(true);

    try {
      const response = await fetch("/api/livekit/end", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ roomName }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to end the class.");
      }

      await room.disconnect();
      router.push("/dashboard");
    } catch (error) {
      console.error("End class error:", error);

      alert(
        error instanceof Error ? error.message : "Unable to end the class.",
      );

      setEnding(false);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopySuccess(true);

      window.setTimeout(() => setCopySuccess(false), 1800);
    } catch {
      alert("Unable to copy code.");
    }
  };

  const getTrackForParticipant = (
    identity: string,
  ): TrackReference | undefined => {
    return (
      publishedTracks.find(
        (track) =>
          track.participant.identity === identity &&
          track.source === Track.Source.ScreenShare,
      ) ||
      publishedTracks.find(
        (track) =>
          track.participant.identity === identity &&
          track.source === Track.Source.Camera,
      )
    );
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col gap-3 overflow-y-auto bg-slate-100 p-3">
      {/* Classroom header */}
      <div className="flex shrink-0 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            TechTutor Classroom
          </h1>
          <p className="text-xs text-slate-500">Room: {roomName}</p>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Users size={17} />
          {participants.length} connected
          <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
            Live
          </span>
        </div>
      </div>

      {/* Video panels */}
      <section className="grid min-h-[220px] shrink-0 grid-cols-1 gap-3 md:grid-cols-2">
        {participants.slice(0, 2).map((participant) => {
          const track = getTrackForParticipant(participant.identity);

          return (
            <div
              key={participant.identity}
              className="relative min-h-[220px] overflow-hidden rounded-xl bg-slate-900"
            >
              {track ? (
                <VideoTrack
                  trackRef={track}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-700 text-3xl font-bold text-white">
                    {(participant.name || participant.identity)
                      .charAt(0)
                      .toUpperCase()}
                  </div>
                </div>
              )}

              <div className="absolute bottom-3 left-3 rounded-md bg-black/70 px-3 py-1.5 text-sm text-white">
                {participant.name || participant.identity}
                {participant.identity === room.localParticipant.identity
                  ? " (You)"
                  : ""}
              </div>
            </div>
          );
        })}

        {participants.length < 2 && (
          <div className="flex min-h-[220px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white text-center">
            <div>
              <Users className="mx-auto mb-2 text-slate-400" size={32} />
              <p className="font-medium text-slate-700">
                Waiting for the other participant
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Share the invitation with your classroom partner.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Chat and coding */}
      <section className="grid min-h-[420px] flex-1 grid-cols-1 gap-3 lg:grid-cols-[minmax(260px,1fr)_minmax(0,3fr)]">
        {/* Live Chat */}
        <div className="flex min-h-[360px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 px-4 py-3">
            <MessageCircle size={19} className="text-blue-600" />
            <h2 className="font-bold text-slate-800">Live Chat</h2>
          </div>

          <div className="min-h-[160px] flex-1 space-y-3 overflow-y-auto p-3">
            {messages.length === 0 && (
              <p className="mt-8 text-center text-sm text-slate-400">
                Messages will appear here.
              </p>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.mine ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-3 py-2 ${
                    message.mine
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  <p className="mb-1 text-xs font-semibold opacity-75">
                    {message.mine ? "You" : message.sender}
                  </p>
                  <p className="whitespace-pre-wrap break-words text-sm">
                    {message.text}
                  </p>
                  <p className="mt-1 text-right text-[10px] opacity-70">
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form
            className="flex shrink-0 gap-2 border-t border-slate-200 bg-white p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSendMessage();
            }}
          >
            <input
              type="text"
              value={messageInput}
              onChange={(event) => setMessageInput(event.target.value)}
              placeholder="Type a message..."
              autoComplete="off"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />

            <button
              type="submit"
              disabled={!messageInput.trim()}
              className="flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>
        </div>

        {/* Live Coding */}
        <div className="flex min-h-[360px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
            <div className="flex items-center gap-2">
              <Code2 size={19} className="text-blue-600" />
              <h2 className="font-bold text-slate-800">Live Coding</h2>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={language}
                onChange={(event) => handleLanguageChange(event.target.value)}
                className="rounded-md border border-slate-500 bg-slate-700 px-3 py-1.5 text-sm font-medium text-white shadow-sm outline-none transition hover:bg-slate-600 focus:border-blue-400 focus:ring-2 focus:ring-blue-500"
              >
                <option className="bg-slate-700 text-white" value="javascript">
                  JavaScript
                </option>
                <option className="bg-slate-700 text-white" value="typescript">
                  TypeScript
                </option>
                <option className="bg-slate-700 text-white" value="python">
                  Python
                </option>
                <option className="bg-slate-700 text-white" value="html">
                  HTML
                </option>
                <option className="bg-slate-700 text-white" value="css">
                  CSS
                </option>
                <option className="bg-slate-700 text-white" value="java">
                  Java
                </option>
              </select>

              <button
                type="button"
                onClick={copyCode}
                className="flex items-center gap-1 rounded-md border border-slate-300 px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
              >
                <Copy size={14} />
                {copySuccess ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="flex min-h-[250px] flex-1 flex-col bg-[#111827]">
            <div className="flex shrink-0 items-center gap-2 border-b border-slate-700 px-4 py-2 text-xs">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              <span className="h-2 w-2 rounded-full bg-green-400" />
              <span className="ml-2 font-semibold text-white">{language}</span>
              <span className="ml-auto text-slate-300">Shared editor</span>
            </div>

            <textarea
              value={code}
              onChange={(event) => handleCodeChange(event.target.value)}
              spellCheck={false}
              className="min-h-[220px] flex-1 resize-y bg-[#111827] p-4 font-mono text-sm leading-6 text-green-300 outline-none"
              placeholder="Start writing code together..."
            />
          </div>

          <div className="shrink-0 border-t border-slate-200 px-4 py-2 text-xs text-slate-500">
            Changes are shared live with the other participant.
          </div>
        </div>
      </section>

      {/* Meeting controls */}
      <footer className="flex shrink-0 flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
        <button
          type="button"
          onClick={() => void toggleMic()}
          className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${
            micOn
              ? "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              : "border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
          }`}
          aria-label={micOn ? "Mute microphone" : "Unmute microphone"}
        >
          {micOn ? <Mic size={18} /> : <MicOff size={18} />}
          {micOn ? "Mute" : "Unmute"}
        </button>

        <button
          type="button"
          onClick={() => void toggleCamera()}
          className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${
            cameraOn
              ? "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              : "border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
          }`}
          aria-label={cameraOn ? "Turn camera off" : "Turn camera on"}
        >
          {cameraOn ? <Video size={18} /> : <VideoOff size={18} />}
          {cameraOn ? "Camera off" : "Camera on"}
        </button>

        <button
          type="button"
          onClick={() => void toggleScreenShare()}
          className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${
            sharing
              ? "border-blue-300 bg-blue-50 text-blue-700"
              : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <MonitorUp size={18} />
          {sharing ? "Stop sharing" : "Share screen"}
        </button>

        <button
          type="button"
          onClick={() => void leaveRoom()}
          disabled={leaving || ending}
          className="flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {leaving ? (
            <Loader2 className="animate-spin" size={17} />
          ) : (
            <LogOut size={17} />
          )}
          {leaving ? "Leaving..." : "Leave"}
        </button>

        {role === "mentor" && (
          <button
            type="button"
            onClick={() => void endClass()}
            disabled={ending || leaving}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {ending ? (
              <Loader2 className="animate-spin" size={17} />
            ) : (
              <PhoneOff size={17} />
            )}
            {ending ? "Ending..." : "End Class"}
          </button>
        )}
      </footer>
    </div>
  );
}

function SessionContent() {
  const searchParams = useSearchParams();
  const roomName = searchParams.get("room") || "";

  const [token, setToken] = useState("");
  const [serverUrl, setServerUrl] = useState("");
  const [role, setRole] = useState<"mentor" | "student">("student");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function connect() {
      if (!roomName) {
        setError(
          "No classroom room name was provided. Open an accepted invitation from your dashboard.",
        );
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("/api/livekit/token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ roomName }),
        });

        const responseText = await response.text();

        let data: {
          token?: string;
          serverUrl?: string;
          role?: "mentor" | "student";
          error?: string;
        };

        try {
          data = JSON.parse(responseText);
        } catch {
          console.error("Token API response:", responseText);
          throw new Error(
            `Token API returned an invalid response (HTTP ${response.status}). Check the server logs.`,
          );
        }

        if (!response.ok) {
          throw new Error(data.error || "Unable to join classroom.");
        }

        if (!data.token || !data.serverUrl) {
          throw new Error(
            "The server did not return LiveKit connection details.",
          );
        }

        if (!cancelled) {
          setToken(data.token);
          setServerUrl(data.serverUrl);
          setRole(data.role === "mentor" ? "mentor" : "student");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to connect to classroom.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void connect();

    return () => {
      cancelled = true;
    };
  }, [roomName]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <Loader2 className="mr-3 animate-spin text-blue-600" />
        <span className="text-slate-700">Connecting to classroom...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
        <div className="max-w-lg rounded-xl border border-red-200 bg-white p-8 shadow">
          <h1 className="text-xl font-bold text-slate-900">
            Classroom unavailable
          </h1>

          <p className="mt-3 text-sm text-red-600">{error}</p>

          <button
            onClick={() => (window.location.href = "/dashboard")}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <LiveKitRoom
      token={token}
      serverUrl={serverUrl}
      connect={true}
      video={true}
      audio={true}
      onError={(err) => {
        console.error("LiveKit error:", err);
        setError(err.message || "LiveKit connection failed.");
      }}
      data-lk-theme="default"
      style={{ minHeight: "calc(100vh - 64px)" }}
    >
      <RoomAudioRenderer />
      <ClassroomWorkspace roomName={roomName} role={role} />
    </LiveKitRoom>
  );
}

export default function SessionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading classroom...
        </div>
      }
    >
      <SessionContent />
    </Suspense>
  );
}
