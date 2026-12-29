"use server";

import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";

export type SignInState = {
  error: string | null;
  email: string;
};

export async function signInAction(
  _prevState: SignInState,
  formData: FormData
): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const { error } = await auth.signIn.email({
    email,
    password,
  });

  if (error) {
    return {
      error:
        error.code === "invalid_credentials"
          ? "E-Mail oder Passwort ist falsch."
          : error.message || "Anmeldung fehlgeschlagen.",
      email,
    };
  }

  redirect("/shows/watchlist");
}
