"use server";

import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/server";

export type SignUpState = {
  error: string | null;
  name: string;
  email: string;
};

export async function signUpAction(
  _prevState: SignUpState,
  formData: FormData
): Promise<SignUpState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (password.length < 8) {
    return {
      error: "Das Passwort muss mindestens 8 Zeichen lang sein.",
      name,
      email,
    };
  }

  const { error } = await auth.signUp.email({
    name,
    email,
    password,
  });

  if (error) {
    return {
      error:
        error.code === "user_already_exists"
          ? "Diese E-Mail-Adresse ist bereits registriert."
          : error.message || "Registrierung fehlgeschlagen.",
      name,
      email,
    };
  }

  redirect("/shows/watchlist");
}
