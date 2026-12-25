import { redirect } from "next/navigation";
import { safeNext } from "@/lib/auth";
import { getSession } from "@/lib/session";
import AuthForm from "../components/AuthForm";
import PageBanner from "../components/PageBanner";

export default function Login({ searchParams }: { searchParams: { next?: string } }) {
  const next = safeNext(searchParams.next);
  if (getSession()) redirect(next);
  return (
    <main>
      <PageBanner title="Log In" />
      <AuthForm mode="login" next={next} />
    </main>
  );
}
