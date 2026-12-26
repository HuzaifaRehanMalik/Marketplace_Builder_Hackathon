export async function sendResetEmail(to: string, token: string) {
  const { RESEND_API_KEY, RESEND_FROM, APP_URL } = process.env;
  // APP_URL is configured, not read from the request: a forged Host header could send the token to another site.
  if (!RESEND_API_KEY || !RESEND_FROM || !APP_URL) throw new Error("RESEND_API_KEY, RESEND_FROM and APP_URL must be set");
  const link = new URL(`/Reset-Password?token=${token}`, APP_URL).href;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    cache: "no-store",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: RESEND_FROM,
      to: [to],
      subject: "Reset your Furniro password",
      text: `Use this link to choose a new password. It works once and expires in 1 hour.\n\n${link}\n\nIf you did not ask for this, ignore this email. Your password has not changed.`,
    }),
  });
  if (!response.ok) throw new Error(`Resend returned ${response.status}: ${await response.text()}`);
}
