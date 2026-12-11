
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  PhoneOff,
} from "lucide-react";

type SignalMessage = {
  from: string;
  type: "offer" | "answer" | "ice";
  data: RTCSessionDescriptionInit | RTCIceCandidateInit;
};

export default function LiveMeeting() {
  const params = useParams<{ meetingId: string }>();
  const meetingId = params.meetingId;

  const localVideo = useRef<HTMLVideoElement>(null);
  const remoteVideo = useRef<HTMLVideoElement>(null);
  const peer = useRef<RTCPeerConnection | null>(null);
  const channel = useRef<any>(null);
  const localStream = useRef<MediaStream | null>(null);
  const screenStream = useRef<MediaStream | null>(null);
  const userId = useRef<string | null>(null);
  const started = useRef(false);

  const [ready, setReady] = useState(false);
  const [connected, setConnected] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [message, setMessage] = useState("Connecting to meeting...");

  const supabase = createClient();

  const sendSignal = useCallback(
    async (type: SignalMessage["type"], data: SignalMessage["data"]) => {
      if (!channel.current || !userId.current) return;

      await channel.current.send({
        type: "broadcast",
        event: "signal",
        payload: {
          from: userId.current,
          type,
          data,
        },
      });
    },
    []
  );

  const startCall = useCallback(async () => {
    if (!peer.current || !userId.current || started.current) return;

    started.current = true;

    try {
      const offer = await peer.current.createOffer();
      await peer.current.setLocalDescription(offer);
      await sendSignal("offer", offer);
      setMessage("Calling the other participant...");
    } catch (error) {
      started.current = false;
      console.error("Could not create call:", error);
      setMessage("Could not start the call. Please try again.");
    }
  }, [sendSignal]);

  useEffect(() => {
    let cancelled = false;
    let mountedPeer: RTCPeerConnection | null = null;

    async function connectMeeting() {
      try {
        if (!meetingId) {
          setMessage("Meeting link is invalid.");
          return;
        }

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
          setMessage("Please log in before joining the meeting.");
          return;
        }

        userId.current = user.id;

        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        localStream.current = stream;

        if (localVideo.current) {
          localVideo.current.srcObject = stream;
        }

        const connection = new RTCPeerConnection({
          iceServers: [
            { urls: "stun:stun.l.google.com:19302" },
          ],
        });

        peer.current = connection;
        mountedPeer = connection;

        stream.getTracks().forEach((track) => {
          connection.addTrack(track, stream);
        });

        connection.ontrack = (event) => {
          if (remoteVideo.current) {
            remoteVideo.current.srcObject = event.streams[0];
          }
          setConnected(true);
          setMessage("You are connected.");
        };

        connection.onicecandidate = (event) => {
          if (event.candidate) {
            void sendSignal("ice", event.candidate.toJSON());
          }
        };

        connection.onconnectionstatechange = () => {
          const state = connection.connectionState;

          if (state === "connected") {
            setConnected(true);
            setMessage("You are connected.");
          } else if (state === "disconnected") {
            setConnected(false);
            setMessage("Connection interrupted. Reconnecting...");
          } else if (state === "failed") {
            setConnected(false);
            setMessage("Connection failed. Check your network.");
          }
        };

        const room = supabase.channel(`meeting:${meetingId}`, {
          config: {
            private: true,
            presence: {
              key: user.id,
            },
          },
        });

        channel.current = room;

        room.on("broadcast", { event: "signal" }, async ({ payload }) => {
          const signal = payload as SignalMessage;

          if (!signal || signal.from === user.id || !peer.current) {
            return;
          }

          try {
            if (signal.type === "offer") {
              await peer.current.setRemoteDescription(
                new RTCSessionDescription(
                  signal.data as RTCSessionDescriptionInit
                )
              );

              const answer = await peer.current.createAnswer();
              await peer.current.setLocalDescription(answer);
              await sendSignal("answer", answer);
            }

            if (signal.type === "answer") {
              if (peer.current.signalingState === "have-local-offer") {
                await peer.current.setRemoteDescription(
                  new RTCSessionDescription(
                    signal.data as RTCSessionDescriptionInit
                  )
                );
              }
            }

            if (signal.type === "ice") {
              await peer.current.addIceCandidate(
                new RTCIceCandidate(
                  signal.data as RTCIceCandidateInit
                )
              );
            }
          } catch (error) {
            console.error("Signaling error:", error);
            setMessage("Could not establish the video connection.");
          }
        });

        room.on("presence", { event: "sync" }, () => {
          const presence = room.presenceState();
          const participantIds = Object.keys(presence).sort();

          if (
            participantIds.length === 2 &&
            participantIds[0] === user.id
          ) {
            void startCall();
          }

          if (participantIds.length > 2) {
            setMessage("This meeting supports two participants only.");
          }
        });

        room.subscribe(async (status) => {
          if (status === "SUBSCRIBED") {
            await room.track({
              user_id: user.id,
              joined_at: new Date().toISOString(),
            });

            if (!cancelled) {
              setReady(true);
              setMessage("Waiting for the other participant...");
            }
          }

          if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
            setMessage(
              "Could not join the meeting channel. Check meeting permissions."
            );
          }
        });
      } catch (error) {
        console.error("Meeting connection error:", error);
        setMessage(
          error instanceof Error
            ? error.message
            : "Could not access your camera or microphone."
        );
      }
    }

    void connectMeeting();

    return () => {
      cancelled = true;
      started.current = false;

      if (channel.current) {
        void supabase.removeChannel(channel.current);
        channel.current = null;
      }

      mountedPeer?.close();

      if (peer.current === mountedPeer) {
        peer.current = null;
      }

      localStream.current?.getTracks().forEach((track) => track.stop());
      screenStream.current?.getTracks().forEach((track) => track.stop());

      localStream.current = null;
      screenStream.current = null;
    };
  }, [meetingId, sendSignal, startCall, supabase]);

  function toggleMic() {
    const track = localStream.current?.getAudioTracks()[0];
    if (!track) return;

    track.enabled = !track.enabled;
    setMicOn(track.enabled);
  }

  function toggleCamera() {
    const track = localStream.current?.getVideoTracks()[0];
    if (!track) return;

    track.enabled = !track.enabled;
    setCameraOn(track.enabled);
  }

  async function toggleScreenShare() {
    if (!peer.current || !localStream.current) return;

    try {
      if (sharing) {
        screenStream.current?.getTracks().forEach((track) => track.stop());
        return;
      }

      const display = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      });

      const screenTrack = display.getVideoTracks()[0];
      const sender = peer.current
        .getSenders()
        .find((item) => item.track?.kind === "video");

      if (!sender) {
        display.getTracks().forEach((track) => track.stop());
        setMessage("Could not find a video track to replace.");
        return;
      }

      screenStream.current = display;
      await sender.replaceTrack(screenTrack);
      setSharing(true);

      screenTrack.onended = async () => {
        const cameraTrack = localStream.current?.getVideoTracks()[0];

        if (cameraTrack) {
          await sender.replaceTrack(cameraTrack);
        }

        screenStream.current = null;
        setSharing(false);
      };
    } catch (error) {
      console.error("Screen sharing error:", error);
      setMessage("Screen sharing was cancelled or unavailable.");
    }
  }

  async function leaveMeeting() {
    screenStream.current?.getTracks().forEach((track) => track.stop());
    localStream.current?.getTracks().forEach((track) => track.stop());

    peer.current?.close();
    peer.current = null;

    if (channel.current) {
      await supabase.removeChannel(channel.current);
      channel.current = null;
    }

    setConnected(false);
    setReady(false);
    setMessage("You left the meeting.");
  }

  return (
    <main className="min-h-screen bg-sky-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              TechTutor Live Classroom
            </h1>
            <p className="text-sm text-slate-500">
              Learn • Build • Grow
            </p>
          </div>

          <span className="rounded-full bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
            {connected ? "Connected" : ready ? "Waiting" : "Joining"}
          </span>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          <div className="relative min-h-64 overflow-hidden rounded-2xl bg-slate-900">
            <video
              ref={localVideo}
              autoPlay
              muted
              playsInline
              className="h-full min-h-64 w-full object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-lg bg-black/60 px-3 py-1 text-sm text-white">
              You
            </span>
          </div>

          <div className="relative min-h-64 overflow-hidden rounded-2xl bg-slate-900">
            <video
              ref={remoteVideo}
              autoPlay
              playsInline
              className="h-full min-h-64 w-full object-cover"
            />
            {!connected && (
              <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-white">
                Waiting for the other participant...
              </div>
            )}
            <span className="absolute bottom-3 left-3 rounded-lg bg-black/60 px-3 py-1 text-sm text-white">
              Other participant
            </span>
          </div>
        </section>

        <p className="my-5 text-center text-sm text-slate-600">
          {message}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={toggleMic}
            disabled={!ready}
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-slate-700 shadow-sm disabled:opacity-50"
          >
            {micOn ? <Mic /> : <MicOff />}
            {micOn ? "Mute" : "Unmute"}
          </button>

          <button
            onClick={toggleCamera}
            disabled={!ready}
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-slate-700 shadow-sm disabled:opacity-50"
          >
            {cameraOn ? <Video /> : <VideoOff />}
            {cameraOn ? "Camera off" : "Camera on"}
          </button>

          <button
            onClick={toggleScreenShare}
            disabled={!ready}
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-slate-700 shadow-sm disabled:opacity-50"
          >
            <MonitorUp />
            {sharing ? "Stop sharing" : "Share screen"}
          </button>

          <button
            onClick={leaveMeeting}
            className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white shadow-sm hover:bg-red-700"
          >
            <PhoneOff />
            Leave meeting
          </button>
        </div>
      </div>
    </main>
  );
}
