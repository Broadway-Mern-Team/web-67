import RegisterForm from "@/components/auth/RegisterForm";
import AuthProtectedLayout from "@/components/authProtected/ProtectedAuthLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register || Ecommerce website",
  description: "Create a store account.",
};

export default function RegisterPage() {
  return (<AuthProtectedLayout>
    <RegisterForm />
  </AuthProtectedLayout>)
}
