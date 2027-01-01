'use client'
import { ReactNode, useEffect } from "react";
import SellerSidbar from "@/components/seller/SellerSidebar"
import socket from "@/lib/config/Socket"
import {useDispatch} from "react-redux"
import {type AppDispatch} from "@/lib/config/Store"
import {getLoggedInUser} from "@/lib/reducer/AuthReducer"
import UserHeader from "../admin/AdminHeader";

export default function SellerLayoutPartials({children}: {children: ReactNode}) {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    socket.connect(); // Socket connection establishes from here
    
    dispatch(getLoggedInUser());
  }, []);
  return (
    <>
      <section className="w-full flex h-screen overflow-hidden">
        <SellerSidbar />

        <main className="flex min-w-0 flex-1 flex-col">
          <UserHeader />
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto w-full  p-4 sm:p-6 lg:p-8">{children}</div>
          </div>
          <footer className="flex h-12 shrink-0 items-center justify-between border-t border-slate-200 bg-white px-4 text-xs text-slate-500 sm:px-6">
            <span>&copy; {new Date().getFullYear()} Broadway Infosys</span>
            <span>V1.0.0</span>
          </footer>
        </main>
      </section>
    </>
  );
}