"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { signInZodSchema } from "@/lib/zod/schemas/signinSchema";

type SignInValues = z.infer<typeof signInZodSchema>;

const inputClass =
  "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-one outline-none transition " +
  "placeholder:text-one/40 hover:border-one/30 focus:border-three focus:ring-4 focus:ring-three/30 " +
  "disabled:opacity-60";
const inputOk = "border-one/15";
const inputBad = "border-red-400 focus:border-red-500 focus:ring-red-500/20";
const primaryBtn =
  "flex w-full items-center justify-center gap-2 rounded-xl bg-one px-4 py-2.5 text-sm " +
  "font-semibold text-two transition hover:bg-one/90 active:scale-[0.99] " +
  "disabled:cursor-not-allowed disabled:opacity-50";

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-two/40 border-t-two"
    />
  );
}

function ErrorBanner({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {message}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-xs text-red-600">
      {message}
    </p>
  );
}

function SignInForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInZodSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  const onSubmit = async (values: SignInValues) => {
    setServerError(null);

    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setServerError("Invalid email or password.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setServerError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-one via-one to-one/80 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(61,245,166,0.15),transparent_50%)]" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-three text-xl font-bold text-one shadow-lg shadow-three/20">
            d
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-two">
            droplet
          </h1>
          <p className="text-sm text-two/60">
            Your cloud storage, ready in seconds.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/95 p-8 shadow-2xl backdrop-blur">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold text-one">Welcome back</h2>
              <p className="text-sm text-one/50">
                Sign in to access your files.
              </p>
            </div>

            <ErrorBanner
              message={serverError ?? "Some error."}
            />

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-one">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`${inputClass} ${errors.email ? inputBad : inputOk}`}
                {...register("email")}
              />
              <FieldError id="email-error" message={errors.email?.message} />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-sm font-medium text-one"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                className={`${inputClass} ${errors.password ? inputBad : inputOk}`}
                {...register("password")}
              />
              <FieldError id="password-error" message={errors.password?.message} />
            </div>

            <button
              type="submit"
              className={`${primaryBtn} mt-2`}
              disabled={isSubmitting}
            >
              {isSubmitting ? <Spinner /> : "Sign in"}
            </button>

            <p className="text-center text-sm text-one/50">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-one underline-offset-4 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignInForm;
