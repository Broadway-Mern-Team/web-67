import AuthProtectedLayout from "@/components/authProtected/ProtectedAuthLayout";

export default function CustomerDashboardLayout({children}: LayoutProps<"/customer">) {
  return (
    <AuthProtectedLayout>
    
      {children}
    </AuthProtectedLayout>
  );
}