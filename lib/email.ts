import nodemailer from "nodemailer";
import type { ContactFormValues } from "@/lib/validation";

export type SendEmailResult =
  | { ok: true; id: string }
  | { ok: false; code: "UNCONFIGURED" | "PROVIDER_ERROR"; message: string };

const DEFAULT_SMTP_HOST = "smtp.gmail.com";
const DEFAULT_SMTP_PORT = 465;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replaceAll(/[\r\n]+/g, " ").trim();
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim() || DEFAULT_SMTP_HOST;
  const rawPort = process.env.SMTP_PORT?.trim();
  const parsedPort = rawPort ? Number.parseInt(rawPort, 10) : DEFAULT_SMTP_PORT;
  const port =
    Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
      ? parsedPort
      : DEFAULT_SMTP_PORT;

  const rawSecure = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    rawSecure === "true" || (rawSecure !== "false" && port === 465);

  const user = process.env.SMTP_USER?.trim() || "";
  // Google displays App Passwords in 4-character groups separated by spaces; strip spaces for gmail SMTP
  const rawPass = process.env.SMTP_PASS || "";
  const pass =
    host.toLowerCase().includes("gmail.com")
      ? rawPass.replaceAll(/\s+/g, "")
      : rawPass.trim();

  // Gmail SMTP rewrites/requires From to match the authenticated address (or verified Send-As alias)
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || user;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || user;

  return { host, port, secure, user, pass, from, to };
}

function classifySmtpError(error: unknown): {
  code: string;
  responseCode: number | null;
  reason: string;
} {
  const code =
    error && typeof error === "object" && "code" in error
      ? String((error as { code?: unknown }).code)
      : "UNKNOWN";
  const responseCode =
    error &&
    typeof error === "object" &&
    "responseCode" in error &&
    typeof (error as { responseCode?: unknown }).responseCode === "number"
      ? (error as { responseCode: number }).responseCode
      : null;
  const rawResponse =
    error &&
    typeof error === "object" &&
    "response" in error &&
    typeof (error as { response?: unknown }).response === "string"
      ? (error as { response: string }).response.toLowerCase()
      : "";

  let reason = "smtp_error";
  if (rawResponse.includes("5.7.8") || rawResponse.includes("username and password not accepted")) {
    reason = "invalid_credentials_or_app_password_required";
  } else if (rawResponse.includes("5.7.9") || rawResponse.includes("application-specific password required")) {
    reason = "google_app_password_required";
  } else if (code === "EAUTH") {
    reason = "auth_rejected";
  } else if (code === "ETIMEDOUT" || code === "ESOCKET") {
    reason = "connection_timeout_or_socket_error";
  } else if (code === "ECONNECTION" || code === "EDNS") {
    reason = "connection_or_dns_error";
  }

  return { code, responseCode, reason };
}

export async function sendContactEmail(
  data: Omit<ContactFormValues, "website">
): Promise<SendEmailResult> {
  const config = getSmtpConfig();

  if (!config.user || !config.pass || !config.to) {
    return {
      ok: false,
      code: "UNCONFIGURED",
      message:
        "Email delivery is not configured yet on this deployment. Add SMTP_USER and SMTP_PASS (Gmail App Password) environment variables, or reach out via LinkedIn or GitHub.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      requireTLS: !config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    const subject = sanitizeHeaderValue(
      `Portfolio inquiry: ${data.projectType} — ${data.name}`
    );

    const textLines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.company ? `Company: ${data.company}` : null,
      `Project type: ${data.projectType}`,
      data.budgetRange ? `Budget range: ${data.budgetRange}` : null,
      "",
      "Message:",
      data.message,
    ].filter((line): line is string => line !== null);

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #171717; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 16px; font-size: 18px; border-bottom: 1px solid #e5e5e5; padding-bottom: 12px;">New Portfolio Inquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr><td style="padding: 4px 12px 4px 0; color: #666666; width: 130px;">Name</td><td>${escapeHtml(data.name)}</td></tr>
          <tr><td style="padding: 4px 12px 4px 0; color: #666666;">Email</td><td><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
          ${data.company ? `<tr><td style="padding: 4px 12px 4px 0; color: #666666;">Company</td><td>${escapeHtml(data.company)}</td></tr>` : ""}
          <tr><td style="padding: 4px 12px 4px 0; color: #666666;">Project type</td><td>${escapeHtml(data.projectType)}</td></tr>
          ${data.budgetRange ? `<tr><td style="padding: 4px 12px 4px 0; color: #666666;">Budget range</td><td>${escapeHtml(data.budgetRange)}</td></tr>` : ""}
        </table>
        <div style="border-top: 1px solid #e5e5e5; padding-top: 16px;">
          <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #666666;">Message</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(data.message)}</p>
        </div>
      </div>
    `.trim();

    const info = await transporter.sendMail({
      from: config.from,
      to: config.to,
      replyTo: sanitizeHeaderValue(data.email),
      subject,
      text: textLines.join("\n"),
      html: htmlBody,
    });

    return { ok: true, id: info.messageId || "sent" };
  } catch (error) {
    const diagnostic = classifySmtpError(error);
    console.error(
      `SMTP contact email error (host=${config.host} port=${config.port} code=${diagnostic.code} smtp=${diagnostic.responseCode ?? "none"} reason=${diagnostic.reason})`
    );

    return {
      ok: false,
      code: "PROVIDER_ERROR",
      message:
        "Email delivery is temporarily unavailable. Please try again shortly or reach out via LinkedIn or GitHub.",
    };
  }
}
