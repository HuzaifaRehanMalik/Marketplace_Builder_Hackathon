"use client";
import Link from "next/link";
import { useFormState } from "react-dom";
import { login, register } from "../actions";
import SubmitButton from "./SubmitButton";

const input = "mt-1 block w-full border rounded-xl p-2";

export default function AuthForm({ mode, next }: { mode: "login" | "register"; next: string }) {
  const isLogin = mode === "login";
  const [error, action] = useFormState(isLogin ? login : register, undefined);
  return (
    <form action={action} className="max-w-xl mx-auto p-4 pb-20 space-y-4">
      {next === "/Checkout" && <p className="bg-[#F9F1E7] p-4">Please log in or create an account to complete your purchase. Your cart is saved.</p>}
      <input type="hidden" name="next" value={next} />
      {!isLogin && (
        <div>
          <label htmlFor="name" className="block text-sm font-medium">Name</label>
          <input id="name" name="name" autoComplete="name" maxLength={200} className={input} required />
        </div>
      )}
      <div>
        <label htmlFor="email" className="block text-sm font-medium">Email Address</label>
        <input type="email" id="email" name="email" autoComplete="email" maxLength={200} className={input} required />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium">Password{!isLogin && " (at least 8 characters)"}</label>
        <input
          type="password"
          id="password"
          name="password"
          autoComplete={isLogin ? "current-password" : "new-password"}
          minLength={isLogin ? undefined : 8}
          maxLength={200}
          className={input}
          required
        />
      </div>
      {isLogin && (
        <p className="text-right"><Link href="/Forgot-Password" className="text-[#B88E2F]">Forgot password?</Link></p>
      )}
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <SubmitButton>{isLogin ? "Log In" : "Create Account"}</SubmitButton>
      <p className="text-center text-[#9F9F9F]">
        {isLogin ? "New here? " : "Already have an account? "}
        <Link href={`/${isLogin ? "Register" : "Login"}?next=${encodeURIComponent(next)}`} className="text-[#B88E2F] font-bold">
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
