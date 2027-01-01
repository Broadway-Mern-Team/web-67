import { Inter, Montserrat } from "next/font/google";
import "../global.css"
import AuthProtectedLayout from "@/components/authProtected/ProtectedAuthLayout";
import AdminLayoutPartials from "@/components/admin/LayoutPartials"
const InterSans = Inter({
  variable: "--font-custom-mono",
  subsets: ["latin"]
})

const MonserratSans = Montserrat({
  variable: "--font-custom-sans",
  subsets: ['latin']
})
export default function AdminLayout({children}: LayoutProps<'/'>) {
  return (
    <html
      className={`${InterSans.variable} ${MonserratSans.variable} antialiased`}
    >
      <body className="bg-slate-100 font-sans text-slate-900">
        <AuthProtectedLayout>
          <AdminLayoutPartials>
            {children}
          </AdminLayoutPartials>
        </AuthProtectedLayout>
      </body>
    </html>
  );
}