
import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { encryptGmailToken } from "@/lib/gmailTokenEncryption";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const code = searchParams.get("code");
    const state = searchParams.get("state");
    const googleError = searchParams.get("error");

    const savedState = request.cookies.get("gmail_oauth_state")?.value;

    if (googleError) {
      return NextResponse.json(
        { error: "Google authorization was cancelled or denied." },
        { status: 400 }
      );
    }

    if (!code || !state || !savedState || state !== savedState) {
      return NextResponse.json(
        { error: "Invalid OAuth callback or state." },
        { status: 400 }
      );
    }

    const oauth2Client = new google.auth.OAuth2(
      process.env.GMAIL_CLIENT_ID,
      process.env.GMAIL_CLIENT_SECRET,
      process.env.GMAIL_REDIRECT_URI
    );

    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    const oauth2 = google.oauth2({
      version: "v2",
      auth: oauth2Client,
    });

    const profile = await oauth2.userinfo.get();

    const connectedEmail = profile.data.email?.toLowerCase();
    const expectedEmail = process.env.GMAIL_SENDER_EMAIL?.toLowerCase();

    if (!connectedEmail || connectedEmail !== expectedEmail) {
      return NextResponse.json(
        { error: "Please authorize using the PetalBloom Gmail account." },
        { status: 403 }
      );
    }

    if (!tokens.refresh_token) {
      return NextResponse.json(
        {
          error:
            "Google did not return a refresh token. Revoke previous app access and authorize again.",
        },
        { status: 400 }
      );
    }

    const encryptedRefreshToken = encryptGmailToken(
      tokens.refresh_token
    );

    const { error: saveError } = await supabaseAdmin
      .from("gmail_credentials")
      .upsert(
        {
          id: "petalbloom",
          sender_email: connectedEmail,
          encrypted_refresh_token: encryptedRefreshToken,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      );

    if (saveError) {
      console.error("Gmail credential save error:", saveError);

      return NextResponse.json(
        { error: "Unable to securely save Gmail credentials." },
        { status: 500 }
      );
    }

    console.log("PetalBloom Gmail connected:", connectedEmail);

    const response = NextResponse.json({
      success: true,
      message:
        "PetalBloom Gmail account connected and saved successfully.",
      email: connectedEmail,
    });

    response.cookies.set("gmail_oauth_state", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/gmail",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("Gmail OAuth callback error:", error);

    return NextResponse.json(
      { error: "Unable to complete Gmail authorization." },
      { status: 500 }
    );
  }
}
