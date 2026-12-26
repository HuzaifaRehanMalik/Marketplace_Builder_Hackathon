import { redirect } from "next/navigation";
import { safeNext } from "@/lib/auth";
import { getSession } from "@/lib/session";
import AuthForm from "../components/AuthForm";
import PageBanner from "../components/PageBanner";

export default function Register({ searchParams }: { searchParams: { next?: string } }) {
  const next = safeNext(searchParams.next);
  if (getSession()) redirect(next);
  return (
    <main>
      <PageBanner title="Create Account" />
      <AuthForm mode="register" next={next} />
    </main>
  );
}
