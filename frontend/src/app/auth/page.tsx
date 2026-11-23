import AuthLayout from "@/components/layout/AuthLayout";
import { AuthFlow } from "@/components/forms/AuthFlow";

export default function AuthPage() {
  return (
    <AuthLayout>
      <AuthFlow redirectTo="/dashboard" loginRedirectTo="/" />
    </AuthLayout>
  );
}
