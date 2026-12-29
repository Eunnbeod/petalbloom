
import "server-only";

import { google } from "googleapis";
import QRCode from "qrcode";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { decryptGmailToken } from "@/lib/gmailTokenEncryption";
import sharp from "sharp";
import { generateHeartQR } from "@/lib/heartQrRenderer";

type SendPetalBloomEmailParams = {
  to: string;
  receiverName: string;
  giftLink: string;
  qrColor: string;
  qrStyle: "classic" | "heart";
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function base64Lines(value: string) {
  return value.match(/.{1,76}/g)?.join("\r\n") ?? value;
}

export async function sendPetalBloomEmail({
  to,
  receiverName,
  giftLink,
  qrColor,
  qrStyle,
}: SendPetalBloomEmailParams) {
  try {
    const senderEmail = process.env.GMAIL_SENDER_EMAIL;

    if (!senderEmail) {
      throw new Error("GMAIL_SENDER_EMAIL is not configured.");
    }

    if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
      throw new Error("Invalid recipient email address.");
    }

    if (!giftLink.startsWith("https://")) {
      throw new Error("Gift link must use HTTPS.");
    }

    const { data: credential, error: credentialError } =
      await supabaseAdmin
        .from("gmail_credentials")
        .select("encrypted_refresh_token, sender_email")
        .eq("id", "petalbloom")
        .single();

    if (credentialError || !credential) {
      throw new Error("PetalBloom Gmail credentials were not found.");
    }

    const oauth2Client = new google.auth.OAuth2(
      process.env.GMAIL_CLIENT_ID,
      process.env.GMAIL_CLIENT_SECRET,
      process.env.GMAIL_REDIRECT_URI
    );

    const refreshToken = decryptGmailToken(
      credential.encrypted_refresh_token
    );

    oauth2Client.setCredentials({
      refresh_token: refreshToken,
    });

    const gmail = google.gmail({
      version: "v1",
      auth: oauth2Client,
    });

const qrSvg =
  qrStyle === "heart"
    ? await generateHeartQR({
        value: giftLink,
        color: qrColor,
        background: "#FFFFFF",
      })
    : null;

const qrBuffer = qrSvg
  ? await sharp(Buffer.from(qrSvg))
      .png()
      .toBuffer()
  : await QRCode.toBuffer(giftLink, {
      type: "png",
      width: 600,
      margin: 3,
      errorCorrectionLevel: "H",
      color: {
        dark: /^#[0-9A-Fa-f]{6}$/.test(qrColor)
          ? qrColor
          : "#EC6F9D",
        light: "#FFFFFF",
      },
    });

      console.log("EMAIL QR RESULT:", {
      qrStyle,
      qrColor,
      imageFormat: await sharp(qrBuffer).metadata(),
    });

    const safeName = escapeHtml(receiverName || "there");

    const html = `
      <div style="font-family: Arial, sans-serif; color: #49333d; max-width: 560px; margin: auto; padding: 28px 20px; background: #fff9fc; border-radius: 16px;">
        <h1 style="color: #d85b91; text-align: center;">
          PetalBloom
        </h1>

        <p style="font-size: 16px;">
          Hello ${safeName}!
        </p>

        <p style="font-size: 15px; line-height: 1.7;">
          Someone has prepared a special digital bouquet for you.
          Your little surprise is ready to be opened.
        </p>

        <div style="text-align: center; margin: 28px 0;">
          <img
            src="cid:giftqr"
            alt="PetalBloom Gift QR Code"
            width="240"
            style="width: 240px; max-width: 100%; height: auto;"
          />
        </div>

        <p style="text-align: center;">
          Scan the QR code or open your gift using the button below.
        </p>

        <div style="text-align: center; margin: 28px 0;">
          <a
            href="${giftLink}"
            style="display: inline-block; background: #e77ca7; color: white; text-decoration: none; padding: 14px 28px; border-radius: 30px; font-weight: bold;"
          >
            Open Your Gift
          </a>
        </div>

        <p style="font-size: 13px; color: #8b7480; text-align: center;">
          With love,<br />
          PetalBloom
        </p>
      </div>
    `;

    const boundary = `petalbloom_${Date.now()}`;

    const mimeMessage = [
      `From: PetalBloom <${senderEmail}>`,
      `To: ${to}`,
      "Subject: Your PetalBloom Gift is Ready!",
      "MIME-Version: 1.0",
      `Content-Type: multipart/related; boundary="${boundary}"`,
      "",
      `--${boundary}`,
      'Content-Type: text/html; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      base64Lines(Buffer.from(html, "utf8").toString("base64")),
      "",
      `--${boundary}`,
      'Content-Type: image/png; name="PetalBloom-QR.png"',
      "Content-Transfer-Encoding: base64",
      "Content-ID: <giftqr>",
      'Content-Disposition: inline; filename="PetalBloom-QR.png"',
      "",
      base64Lines(qrBuffer.toString("base64")),
      "",
      `--${boundary}--`,
    ].join("\r\n");

    const raw = Buffer.from(mimeMessage)
      .toString("base64url");

    await gmail.users.messages.send({
      userId: "me",
      requestBody: { raw },
    });

    return {
      success: true,
      message: "PetalBloom email sent successfully.",
    };
  } catch (error) {
    console.error("PetalBloom email error:", error);

    throw error;
  }
}
