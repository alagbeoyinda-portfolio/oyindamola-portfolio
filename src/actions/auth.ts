"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/auth/password";
import { createAdminSession, deleteAdminSession } from "@/lib/auth/session";
import {
  checkLoginRateLimit,
  consumeLoginRateLimit,
  clearAccountLoginAttempts,
} from "@/lib/auth/rate-limit";

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
});

export type LoginState = {
  error?: string;
};

function getClientIp(headerStore: Headers): string {
  // These headers must come from the trusted deployment proxy.
  const forwardedFor = headerStore.get("x-forwarded-for");

  if (forwardedFor) {
    const firstAddress = forwardedFor.split(",")[0]?.trim();

    if (firstAddress) {
      return firstAddress.slice(0, 64);
    }
  }

  const realIp = headerStore.get("x-real-ip")?.trim();

  return realIp ? realIp.slice(0, 64) : "unknown";
}

export async function loginAdmin(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Invalid email or password." };
  }

  const email = parsed.data.email.toLowerCase();
  const password = parsed.data.password;

  const headerStore = await headers();
  const ipAddress = getClientIp(headerStore);

  const rateLimit = await checkLoginRateLimit(email, ipAddress);

  if (rateLimit.blocked) {
    return {
      error: "Unable to sign in. Please try again later.",
    };
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email },
    select: {
      id: true,
      passwordHash: true,
    },
  });

  const passwordIsValid = admin
    ? await verifyPassword(admin.passwordHash, password)
    : false;

  if (!admin || !passwordIsValid) {
    await consumeLoginRateLimit(email, ipAddress);

    return {
      error: "Invalid email or password.",
    };
  }

  await clearAccountLoginAttempts(email);
  await createAdminSession(admin.id);

  redirect("/admin");
}

export async function logoutAdmin(): Promise<{ success: boolean }> {
  await deleteAdminSession();

  return { success: true };
}
