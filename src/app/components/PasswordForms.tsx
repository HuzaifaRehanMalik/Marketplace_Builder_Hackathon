"use client";
import Link from "next/link";
import { useFormState } from "react-dom";
import { requestPasswordReset, resetPassword } from "../actions";
import SubmitButton from "./SubmitButton";

const input = "mt-1 block w-full border rounded-xl p-2";
const formClass = "max-w-xl mx-auto p-4 pb-20 space-y-4";

export function ForgotPasswordForm() {
  const [state, action] = useFormState(requestPasswordReset, {});
  if (state.sent)
    return (
      <p role="status" className="max-w-xl mx-auto mb-20 bg-[#F9F1E7] p-4">
        If an account uses that email, a reset link is on its way. It expires in 1 hour. Check your spam folder too.
      </p>
    );
  return (
    <form action={action} className={formClass}>
      <p>Enter your email address and we will send you a link to choose a new password.</p>
      <div>
        <label htmlFor="email" className="block text-sm font-medium">Email Address</label>
        <input type="email" id="email" name="email" autoComplete="email" maxLength={200} className={input} required />
      </div>
      {state.error && <p role="alert" className="text-red-600">{state.error}</p>}
      <SubmitButton>Send Reset Link</SubmitButton>
      <p className="text-center"><Link href="/Login" className="text-[#B88E2F] font-bold">Back to log in</Link></p>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [error, action] = useFormState(resetPassword, undefined);
  return (
    <form action={action} className={formClass}>
      <input type="hidden" name="token" value={token} />
      <div>
        <label htmlFor="password" className="block text-sm font-medium">New Password (at least 8 characters)</label>
        <input type="password" id="password" name="password" autoComplete="new-password" minLength={8} maxLength={200} className={input} required />
      </div>
      <div>
        <label htmlFor="confirm" className="block text-sm font-medium">Confirm New Password</label>
        <input type="password" id="confirm" name="confirm" autoComplete="new-password" minLength={8} maxLength={200} className={input} required />
      </div>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <SubmitButton>Change Password</SubmitButton>
      <p className="text-center"><Link href="/Forgot-Password" className="text-[#B88E2F] font-bold">Request a new link</Link></p>
    </form>
  );
}
