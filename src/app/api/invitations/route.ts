import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Verify logged-in user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please sign in first." },
        { status: 401 },
      );
    }

    // Verify mentor profile
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, role, mentor_approved")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) {
      console.error("Profile error:", profileError);

      return NextResponse.json(
        { error: "Could not verify mentor profile." },
        { status: 500 },
      );
    }

    if (
      !profile ||
      profile.role !== "mentor" ||
      profile.mentor_approved !== true
    ) {
      return NextResponse.json(
        { error: "Only approved mentors can invite students." },
        { status: 403 },
      );
    }

    // Read student email
    const body = await request.json();

    const studentEmail =
      typeof body.studentEmail === "string"
        ? body.studentEmail.trim().toLowerCase()
        : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail)) {
      return NextResponse.json(
        { error: "Enter a valid student email address." },
        { status: 400 },
      );
    }

    if (studentEmail === user.email?.toLowerCase()) {
      return NextResponse.json(
        { error: "You cannot invite yourself." },
        { status: 400 },
      );
    }

    // Generate secure invitation token
    const rawToken = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256").update(rawToken).digest("hex");

    const roomName = `techtutor-${randomBytes(16).toString("hex")}`;

    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    // Save invitation
    const { data: invitation, error: insertError } = await supabase
      .from("invitations")
      .insert({
        mentor_id: user.id,
        student_email: studentEmail,
        token_hash: tokenHash,
        room_name: roomName,
        expires_at: expiresAt,
      })
      .select("id, room_name, expires_at")
      .single();

    if (insertError) {
      console.error("Invitation insert error:", insertError);

      return NextResponse.json(
        {
          error: "Failed to create invitation.",
          details: insertError.message,
        },
        { status: 500 },
      );
    }

    // Generate invitation link
    const link = `${request.nextUrl.origin}/invite/${rawToken}`;

    // Return link in multiple formats for frontend compatibility
    return NextResponse.json({
      success: true,
      message: "Invitation created successfully.",
      invitationLink: link,
      link: link,
      invitation: {
        id: invitation.id,
        roomName: invitation.room_name,
        studentEmail,
        expiresAt: invitation.expires_at,
        link: link,
        invitationLink: link,
      },
    });
  } catch (error) {
    console.error("Invitation API error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unexpected invitation error.",
      },
      { status: 500 },
    );
  }
}
