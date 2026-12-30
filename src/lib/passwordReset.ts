import jwt from "jsonwebtoken";

const BASE_SECRET =
  process.env.NEXTAUTH_SECRET || "supersecretkey-proofstack-dev-1234";

function getUserResetSecret(hashedPassword: string | null | undefined): string {
  return `${BASE_SECRET}:pwreset:${hashedPassword || "empty"}`;
}

export function createPasswordResetToken(
  userId: string,
  hashedPassword: string | null | undefined
): string {
  return jwt.sign(
    { sub: userId, purpose: "password_reset" },
    getUserResetSecret(hashedPassword),
    { expiresIn: "15m" }
  );
}

export function decodePasswordResetTokenSub(token: string): string | null {
  try {
    const decoded = jwt.decode(token) as { sub?: string; purpose?: string } | null;
    if (!decoded || typeof decoded.sub !== "string" || decoded.purpose !== "password_reset") {
      return null;
    }
    return decoded.sub;
  } catch {
    return null;
  }
}

export function verifyPasswordResetToken(
  token: string,
  expectedUserId: string,
  hashedPassword: string | null | undefined
): boolean {
  try {
    const payload = jwt.verify(token, getUserResetSecret(hashedPassword)) as {
      sub?: string;
      purpose?: string;
    };
    return payload?.sub === expectedUserId && payload?.purpose === "password_reset";
  } catch {
    return false;
  }
}

export async function sendPasswordResetEmail(
  toEmail: string,
  resetUrl: string
): Promise<{ sent: boolean; provider: "resend" | "console" }> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress =
    process.env.EMAIL_FROM?.trim() || "code.gessions <onboarding@resend.dev>";

  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toEmail],
        subject: "Reset your code.gessions password",
        html: `
          <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
            <h2 style="margin-bottom: 12px;">Reset your password</h2>
            <p style="color: #4b5563; line-height: 1.5;">
              We received a request to reset the password for your <strong>code.gessions</strong> account.
              This link expires in 15 minutes and can only be used once.
            </p>
            <p style="margin: 24px 0;">
              <a href="${resetUrl}" style="background: #f59e0b; color: #111827; padding: 12px 20px; border-radius: 6px; text-decoration: none; font-weight: 600;">
                Reset Password
              </a>
            </p>
            <p style="color: #6b7280; font-size: 12px;">
              If you didn't request this, you can safely ignore this email.
            </p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => res.statusText);
      throw new Error(`Resend API error: ${res.status} ${errText}`);
    }

    return { sent: true, provider: "resend" };
  }

  if (process.env.NODE_ENV !== "production") {
    console.log(`[AUTH] Password reset link for ${toEmail}: ${resetUrl}`);
  }

  return { sent: false, provider: "console" };
}
