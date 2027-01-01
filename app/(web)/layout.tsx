import { Bricolage_Grotesque, Poppins, Roboto_Mono } from "next/font/google";
import "../global.css"
import { Metadata } from "next";
import Header from "@/partials/Header"
import Footer from "@/components/partials/Footer";
import {Toaster} from "sonner"
// import { ReactNode } from "react";

// import Header from "@/components/partials/Header";
// import Header from "../components/partials/Header";
const bricolageSans = Bricolage_Grotesque({
  variable: "--font-custom-sans",
  subsets: ["latin"],
})

const robotoMono = Roboto_Mono({
  variable: "--font-custom-mono",
  subsets: ["latin"]
})

const poppinsMine = Poppins({
  variable: "--font-custom-mine",
  weight: ["100","200","300","400","500","600","700","800","900"],
  subsets: ['latin']
});

// metadata 
// export const metadata: Metadata = {
//   title: "Home page || Ecommerce website",
//   description: "An online store where you will find anything you need.",
//   openGraph: {
//     title: "Home page || Ecommerce website",
//     description: "An online store where you will find anything you need.",
//     images: ["url"],
//     type: "website",
//   },
//   twitter: {
//     title: "Home page || Ecommerce website",
//     description: "An online store where you will find anything you need.",
//     images: ["url"],
//     card: "summary_large_image"
//   },
// };

export const generateMetadata= (): Metadata => {
  // api call 
  return {
    title: "Home page || Ecommerce website",
    description: "An online store where you will find anything you need.",
    openGraph: {
      title: "Home page || Ecommerce website",
      description: "An online store where you will find anything you need.",
      images: ["url"],
      type: "website",
    },
    twitter: {
      title: "Home page || Ecommerce website",
      description: "An online store where you will find anything you need.",
      images: ["url"],
      card: "summary_large_image",
    },
  };

}


export default function HomeLayout({children}: LayoutProps<"/">) {
  // hook directly usable in react

  return (
    <html
      className={`${bricolageSans.variable} ${robotoMono.variable} ${poppinsMine.variable} antialiased`}
    >
      <body>
          {/* Child component */}
          <Toaster richColors closeButton />
          <Header></Header>

          <main>{children}</main>

          <Footer></Footer>
      </body>
    </html>
  );
}