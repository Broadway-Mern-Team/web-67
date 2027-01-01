'use client'
import {useSelector} from "react-redux"
import {RootState} from "@/lib/config/Store"
import {UserDetail} from "@/lib/reducer/AuthReducer"

import {Icon} from "@iconify/react"
import Image from "next/image";
import { useEffect, useState } from "react";
import socket from "@/lib/config/Socket";

export default function UserHeader() {
  const loggedInUser = useSelector((root: RootState) => {
    return root?.Auth?.loggedInUser as UserDetail;
  });
  const [notification, setNotification] = useState<boolean>(false);

  const connectedClient = (data: Record<string, string>) => {
    console.log(data);
    setNotification(true)
    // any operations
    socket.timeout(2000).emit("HELLO", {key: "Value"})
  };

  // socket listner 
  useEffect(() => {
    socket.on("CONNECTION_ACK", connectedClient);
    return() => {
      socket.off("CONNECTION_ACK", connectedClient);
    }
  }, [])
  return (
    <>
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white/80 px-4 backdrop-blur sm:px-6">
        <div className="relative w-full max-w-md">
          <Icon
            icon={"fa7-solid:search"}
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            placeholder="Enter your search..."
            className="w-full rounded-full border border-slate-200 bg-slate-100 py-2 pl-9 pr-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-shite focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="relative flex size-10 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Notificiations"
          >
            <Icon icon={"fa7-solid:bell"} className="size-5" />
            {
              notification ? <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-rose-500 ring-2 ring-white"></span> :<></>
            }
          </button>
          <div className="h-6 w-px bg-slate-200"></div>
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg p-1 pr-2 transition hover:bg-slate-100"
          >
            <div className="size-8 shrink-0 rounded-full bg-linear-to-br from-amber-400 to-rose-500">
              {
                loggedInUser?.image?.url ?<Image src={loggedInUser?.image?.url as string} width={32} height={32} className="w-full rounded-full" alt={loggedInUser?.name} crossOrigin="anonymous"/> :<></>
              }
            </div>
            <span className="hidden text-sm font-medium sm:block">
              {loggedInUser?.name}
            </span>
          </button>
        </div>
      </header>
    </>
  );
}