"use client";

import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
} from "@livekit/components-react";

import "@livekit/components-styles";

type LiveMeetingProps = {
  token: string;
  serverUrl: string;
  onDisconnected?: () => void;
};

export default function LiveMeeting({
  token,
  serverUrl,
  onDisconnected,
}: LiveMeetingProps) {
  if (!token || !serverUrl) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-2xl bg-slate-100 p-6">
        <p className="text-center text-slate-600">
          Meeting connection details are missing.
        </p>
      </div>
    );
  }

  return (
    <div
      data-lk-theme="default"
      className="overflow-hidden rounded-2xl bg-black"
      style={{ minHeight: "500px" }}
    >
      <LiveKitRoom
        token={token}
        serverUrl={serverUrl}
        connect={true}
        audio={true}
        video={true}
        onDisconnected={onDisconnected}
        onError={(error) => {
          console.error("LiveMeeting error:", error);
        }}
      >
        <VideoConference />
        <RoomAudioRenderer />
      </LiveKitRoom>
    </div>
  );
}
