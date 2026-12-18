import "dotenv/config";

import { createInterface } from "node:readline";
import { emitKeypressEvents } from "node:readline";
import { stdin, stdout } from "node:process";

import { prisma } from "../src/lib/prisma";
import argon2 from "argon2";

function ask(question: string): Promise<string> {
  const terminal = createInterface({ input: stdin, output: stdout });

  return new Promise((resolve) => {
    terminal.question(question, (answer) => {
      terminal.close();
      resolve(answer.trim());
    });
  });
}

function askHidden(question: string): Promise<string> {
  if (!stdin.isTTY || !stdin.setRawMode) {
    throw new Error("A terminal is required to enter the password securely.");
  }

  return new Promise((resolve, reject) => {
    stdout.write(question);
    emitKeypressEvents(stdin);
    stdin.setRawMode(true);
    stdin.resume();

    let value = "";

    const cleanup = () => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.removeListener("keypress", onKeypress);
      stdout.write("\n");
    };

    const onKeypress = (
      character: string,
      key: { name?: string; ctrl?: boolean },
    ) => {
      if (key.ctrl && key.name === "c") {
        cleanup();
        reject(new Error("Account setup cancelled."));
        return;
      }

      if (key.name === "return") {
        cleanup();
        resolve(value);
        return;
      }

      if (key.name === "backspace") {
        value = value.slice(0, -1);
        return;
      }

      if (character && !key.ctrl && character.length === 1) {
        value += character;
      }
    };

    stdin.on("keypress", onKeypress);
  });
}

async function main() {
  const existingAdmin = await prisma.adminUser.count();

  if (existingAdmin > 0) {
    throw new Error(
      "An administrator account already exists. No account was created.",
    );
  }

  console.log("\nPortfolio administrator setup\n");

  const name = await ask("Administrator name: ");
  const email = (await ask("Administrator email: ")).toLowerCase();

  if (!name || name.length > 100) {
    throw new Error("Enter a valid administrator name.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error("Enter a valid email address.");
  }

  const password = await askHidden("Create password: ");
  const confirmation = await askHidden("Confirm password: ");

  if (password !== confirmation) {
    throw new Error("The passwords do not match.");
  }

  if (password.length < 12 || password.length > 128) {
    throw new Error("Password must contain between 12 and 128 characters.");
  }

  const passwordHash = await argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });

  await prisma.adminUser.create({
    data: {
      id: "owner",
      name,
      email,
      passwordHash,
    },
  });

  console.log("\nAdministrator account created successfully.");
  console.log("You can now sign in at /admin/login.");
}

main()
  .catch((error: unknown) => {
    console.error(
      "\nAdministrator setup failed:",
      error instanceof Error ? error.message : "An unexpected error occurred.",
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
