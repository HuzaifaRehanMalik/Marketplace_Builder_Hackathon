import PageBanner from "../components/PageBanner";
import { ResetPasswordForm } from "../components/PasswordForms";

export default function ResetPassword({ searchParams }: { searchParams: { token?: string | string[] } }) {
  return (
    <main>
      <PageBanner title="Reset Password" />
      <ResetPasswordForm token={String(searchParams.token ?? "")} />
    </main>
  );
}
