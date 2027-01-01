import LoginForm from "@/components/auth/LoginForm";
import AuthProtectedLayout from "@/components/authProtected/ProtectedAuthLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login || Ecommerce website",
  description: "Sign in to your store account.",
};

export default function LoginPage() {
  return (
    <AuthProtectedLayout>
      <LoginForm />
    </AuthProtectedLayout>
  );
}
