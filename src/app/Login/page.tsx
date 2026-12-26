import { redirect } from "next/navigation";
import { safeNext } from "@/lib/auth";
import { getSession } from "@/lib/session";
import AuthForm from "../components/AuthForm";
import PageBanner from "../components/PageBanner";

export default function Login({ searchParams }: { searchParams: { next?: string; reset?: string } }) {
  const next = safeNext(searchParams.next);
  if (getSession()) redirect(next);
  return (
    <main>
      <PageBanner title="Log In" />
      {searchParams.reset && <p role="status" className="max-w-xl mx-auto bg-[#F9F1E7] p-4">Your password has been changed. Log in with the new one.</p>}
      <AuthForm mode="login" next={next} />
    </main>
  );
}
