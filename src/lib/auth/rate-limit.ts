import "server-only";

import { createHmac } from "node:crypto";
import { prisma } from "@/lib/prisma";

const WINDOW_MINUTES = 15;
const LOCKOUT_MINUTES = 15;

const ACCOUNT_LIMIT = 5;
const IP_LIMIT = 20;

type RateLimitResult = {
  blocked: boolean;
  blockedUntil: Date | null;
};

function getRateLimitKey(identifier: string): string {
  const secret = process.env.AUTH_RATE_LIMIT_SECRET;

  if (!secret) {
    throw new Error("AUTH_RATE_LIMIT_SECRET is missing.");
  }

  return createHmac("sha256", secret).update(identifier).digest("hex");
}

async function isBlocked(key: string): Promise<boolean> {
  const attempt = await prisma.loginAttempt.findUnique({
    where: { key },
    select: { blockedUntil: true },
  });

  return Boolean(attempt?.blockedUntil && attempt.blockedUntil > new Date());
}

async function consumeAttempt(
  key: string,
  limit: number,
): Promise<RateLimitResult> {
  const rows = await prisma.$queryRaw<
    Array<{
      attempts: number;
      blockedUntil: Date | null;
    }>
  >`
    INSERT INTO "LoginAttempt" (
      "key",
      "attempts",
      "windowStartedAt",
      "blockedUntil",
      "updatedAt"
    )
    VALUES (
      ${key},
      1,
      NOW(),
      CASE
        WHEN 1 >= ${limit}
        THEN NOW() + (${LOCKOUT_MINUTES} * INTERVAL '1 minute')
        ELSE NULL
      END,
      NOW()
    )
    ON CONFLICT ("key")
    DO UPDATE SET
      "attempts" = CASE
        WHEN "LoginAttempt"."blockedUntil" > NOW()
          THEN "LoginAttempt"."attempts"
        WHEN "LoginAttempt"."windowStartedAt"
          <= NOW() - (${WINDOW_MINUTES} * INTERVAL '1 minute')
          THEN 1
        ELSE "LoginAttempt"."attempts" + 1
      END,
      "windowStartedAt" = CASE
        WHEN "LoginAttempt"."blockedUntil" > NOW()
          THEN "LoginAttempt"."windowStartedAt"
        WHEN "LoginAttempt"."windowStartedAt"
          <= NOW() - (${WINDOW_MINUTES} * INTERVAL '1 minute')
          THEN NOW()
        ELSE "LoginAttempt"."windowStartedAt"
      END,
      "blockedUntil" = CASE
        WHEN "LoginAttempt"."blockedUntil" > NOW()
          THEN "LoginAttempt"."blockedUntil"
        WHEN (
          CASE
            WHEN "LoginAttempt"."windowStartedAt"
              <= NOW() - (${WINDOW_MINUTES} * INTERVAL '1 minute')
              THEN 1
            ELSE "LoginAttempt"."attempts" + 1
          END
        ) >= ${limit}
          THEN NOW() + (${LOCKOUT_MINUTES} * INTERVAL '1 minute')
        ELSE NULL
      END,
      "updatedAt" = NOW()
    RETURNING "attempts", "blockedUntil"
  `;

  const result = rows[0];

  if (!result) {
    throw new Error("Unable to record login attempt.");
  }

  return {
    blocked: Boolean(result.blockedUntil && result.blockedUntil > new Date()),
    blockedUntil: result.blockedUntil,
  };
}

export async function checkLoginRateLimit(
  email: string,
  ipAddress: string,
): Promise<RateLimitResult> {
  const normalizedEmail = email.trim().toLowerCase();

  const accountKey = getRateLimitKey(`account:${normalizedEmail}`);
  const ipKey = getRateLimitKey(`ip:${ipAddress}`);

  const [accountBlocked, ipBlocked] = await Promise.all([
    isBlocked(accountKey),
    isBlocked(ipKey),
  ]);

  return {
    blocked: accountBlocked || ipBlocked,
    blockedUntil: null,
  };
}

export async function consumeLoginRateLimit(
  email: string,
  ipAddress: string,
): Promise<RateLimitResult> {
  const normalizedEmail = email.trim().toLowerCase();

  const accountKey = getRateLimitKey(`account:${normalizedEmail}`);
  const ipKey = getRateLimitKey(`ip:${ipAddress}`);

  const current = await checkLoginRateLimit(normalizedEmail, ipAddress);

  if (current.blocked) {
    return current;
  }

  const [accountResult, ipResult] = await Promise.all([
    consumeAttempt(accountKey, ACCOUNT_LIMIT),
    consumeAttempt(ipKey, IP_LIMIT),
  ]);

  return {
    blocked: accountResult.blocked || ipResult.blocked,
    blockedUntil: accountResult.blockedUntil ?? ipResult.blockedUntil,
  };
}

export async function consumeContactRateLimit(
  ipAddress: string,
): Promise<RateLimitResult> {
  const contactKey = getRateLimitKey(`contact:${ipAddress}`);
  return consumeAttempt(contactKey, 5);
}

export async function clearAccountLoginAttempts(email: string): Promise<void> {
  const normalizedEmail = email.trim().toLowerCase();
  const accountKey = getRateLimitKey(`account:${normalizedEmail}`);

  await prisma.loginAttempt.deleteMany({
    where: { key: accountKey },
  });
}
