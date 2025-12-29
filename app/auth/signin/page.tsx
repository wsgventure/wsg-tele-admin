"use client";

import * as React from "react";
import { SignInPage, type AuthProvider } from "@toolpad/core/SignInPage";
import { useRouter } from "next/navigation";
import { useSigninMutation } from "@/lib/store/slices/apiSlice";
import NAV_LINKS from "@/constants/navlinks";

const providers: AuthProvider[] = [
  {
    id: "credentials",
    name: "Email and Password",
  },
];

export default function CredentialsSignInPage() {
  const router = useRouter();

  const [authenticateUser, { isLoading, reset, error }] = useSigninMutation();

  const handleSignIn: (
    provider: AuthProvider,
    formData: FormData
  ) => void = async (provider, formData) => {
    try {
      const values = {
        email: formData.get("email"),
        password: formData.get("password"),
      };
      const response = await authenticateUser(values).unwrap();
      router.replace(NAV_LINKS.DASHBOARD, { scroll: true });
    } catch (error) {
      console.log("Error in try catch:", error);
    } finally {
      reset();
    }
  };

  return (
    <SignInPage
      signIn={handleSignIn}
      providers={providers}
      slotProps={{ submitButton: { disabled: isLoading } }}
    />
  );
}
