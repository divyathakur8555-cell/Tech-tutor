import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please sign in before accepting an invitation." },
        { status: 401 },
      );
    }

    const body = await request.json();

    const invitationId =
      typeof body.invitationId === "string" ? body.invitationId.trim() : "";

    if (!invitationId) {
      return NextResponse.json(
        { error: "Invitation ID is required." },
        { status: 400 },
      );
    }

    const { data, error: rpcError } = await supabase.rpc(
      "accept_invitation_by_id",
      {
        p_invitation_id: invitationId,
      },
    );

    if (rpcError) {
      console.error("Invitation acceptance RPC error:", rpcError);

      return NextResponse.json(
        {
          error: rpcError.message || "Could not accept the invitation.",
          details: rpcError.details || null,
        },
        { status: 400 },
      );
    }

    let roomName: string | null = null;

    if (typeof data === "string") {
      roomName = data;
    } else if (data && typeof data === "object") {
      const result = data as {
        room_name?: string;
        roomName?: string;
      };

      roomName = result.room_name || result.roomName || null;
    }

    if (!roomName) {
      console.error("Unexpected invitation RPC result:", data);

      return NextResponse.json(
        { error: "The database did not return a classroom room name." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Invitation accepted successfully.",
      roomName,
      redirectUrl: `/session?room=${encodeURIComponent(roomName)}`,
    });
  } catch (error) {
    console.error("Accept invitation API error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unexpected server error.",
      },
      { status: 500 },
    );
  }
}
