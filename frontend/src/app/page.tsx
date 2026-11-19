import AuthLayout from "@/components/layout/AuthLayout";
import { AuthFlow } from "@/components/forms/AuthFlow";

export default function HomePage() {
  return (
    <AuthLayout>
      <AuthFlow />
    </AuthLayout>
  );
}
