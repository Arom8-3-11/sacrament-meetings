"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export type LoginState = { error: string | null };

export async function authenticate(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") {
        return { error: "The username or password is incorrect." };
      }
      console.error("Authentication failed:", error);
      return { error: "Unable to sign in. Please try again." };
    }
    throw error;
  }

  return { error: null };
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}
