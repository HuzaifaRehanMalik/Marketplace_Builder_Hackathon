import PageBanner from "../components/PageBanner";
import { ForgotPasswordForm } from "../components/PasswordForms";

export default function ForgotPassword() {
  return (
    <main>
      <PageBanner title="Forgot Password" />
      <ForgotPasswordForm />
    </main>
  );
}
