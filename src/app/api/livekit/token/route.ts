import { NextRequest, NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    // Verify signed-in user
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "You must sign in before joining the classroom." },
        { status: 401 },
      );
    }

    // Read room name
    const body = await request.json();

    const roomName =
      typeof body.roomName === "string" ? body.roomName.trim() : "";

    if (!roomName) {
      return NextResponse.json(
        { error: "Classroom room name is missing." },
        { status: 400 },
      );
    }

    // Find the invitation for this classroom
    const { data: invitation, error: invitationError } = await supabase
      .from("invitations")
      .select("id, mentor_id, accepted_by, accepted_at, ended_at, room_name")
      .eq("room_name", roomName)
      .maybeSingle();

    if (invitationError) {
      console.error("Invitation lookup error:", invitationError);

      return NextResponse.json(
        {
          error: "Could not verify the classroom invitation.",
          details: invitationError.message,
        },
        { status: 500 },
      );
    }

    if (!invitation) {
      return NextResponse.json(
        { error: "Classroom invitation was not found." },
        { status: 404 },
      );
    }

    // Check whether the user is the mentor or accepted student
    const isMentor = invitation.mentor_id === user.id;
    const isStudent = invitation.accepted_by === user.id;

    if (!isMentor && !isStudent) {
      return NextResponse.json(
        { error: "You are not authorized to join this classroom." },
        { status: 403 },
      );
    }

    if (!invitation.accepted_at) {
      return NextResponse.json(
        { error: "The student has not accepted this invitation yet." },
        { status: 403 },
      );
    }

    if (invitation.ended_at) {
      return NextResponse.json(
        { error: "This classroom has already ended." },
        { status: 403 },
      );
    }

    // Verify LiveKit server configuration
    const apiKey = process.env.LIVEKIT_API_KEY?.trim();
    const apiSecret = process.env.LIVEKIT_API_SECRET?.trim();
    const serverUrl = process.env.LIVEKIT_URL?.trim();

    if (!apiKey || !apiSecret || !serverUrl) {
      console.error("LiveKit environment variables are missing.");

      return NextResponse.json(
        {
          error:
            "LiveKit configuration is incomplete. Check LIVEKIT_URL, LIVEKIT_API_KEY and LIVEKIT_API_SECRET.",
        },
        { status: 500 },
      );
    }

    if (!serverUrl.startsWith("wss://")) {
      return NextResponse.json(
        {
          error: "LIVEKIT_URL must start with wss://.",
        },
        { status: 500 },
      );
    }

    // Generate LiveKit access token
    const accessToken = new AccessToken(apiKey, apiSecret, {
      identity: user.id,
      name:
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email ||
        user.id,
      ttl: "1h",
    });

    accessToken.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    const token = await accessToken.toJwt();

    if (!token) {
      return NextResponse.json(
        { error: "LiveKit did not generate an access token." },
        { status: 500 },
      );
    }

    console.log("LiveKit token generated:", {
      roomName,
      userId: user.id,
      role: isMentor ? "mentor" : "student",
    });

    // Return the exact fields required by the classroom page
    return NextResponse.json({
      success: true,
      token,
      serverUrl,
      roomName,
      role: isMentor ? "mentor" : "student",
    });
  } catch (error) {
    console.error("LiveKit token API error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unexpected error while generating LiveKit token.",
      },
      { status: 500 },
    );
  }
}
