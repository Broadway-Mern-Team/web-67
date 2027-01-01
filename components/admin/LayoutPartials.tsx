'use client'

import { ReactNode, useEffect} from "react";
import { useDispatch } from "react-redux";
import { getLoggedInUser } from "@/lib/reducer/AuthReducer";
import { AppDispatch } from "@/lib/config/Store";

import AdminSidebar from "@/components/admin/AdminSidebar"

import UserHeader from "@/components/admin/AdminHeader";
import UserFooter from "@/components/admin/AdminFooter";
import socket from "@/lib/config/Socket";

export default function AdminLayoutPartials({children}:{children: ReactNode}) {
  const dispatch = useDispatch<AppDispatch>()
  useEffect(() => {
    socket.connect()    // Socket connection establishes from here
    dispatch(getLoggedInUser())
  },[])
  return (
    <>
        <section className="w-full flex h-screen overflow-hidden">
          <AdminSidebar />

          <main className="flex min-w-0 flex-1 flex-col">
            <UserHeader />
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto w-full  p-4 sm:p-6 lg:p-8">
                {children}
              </div>
            </div>
            <UserFooter />
          </main>
        </section>
    </>
  );
}