import Link from "next/link"
import Image from "next/image"
import {Icon} from "@iconify/react"
import { useSelector } from "react-redux";
import { RootState } from "@/lib/config/Store";
import { UserDetail } from "@/lib/reducer/AuthReducer";

export default function AdminSidebar() {
  const loggedInUser = useSelector((root: RootState) => {
    return root?.Auth.loggedInUser as UserDetail
  })
  return (
    <>
      <aside className="hidden w-72 shrink-0 flex-col border-r border-white/5 bg-gray-900 text-gray-300 lg:flex p-5">
        {/* Branding */}
        <div className="flex h-16 items-center gap-3 border-b border-white/5 px-6">
          <div className="size-9 rounded-xl bg-linear-to-br from-indigo-500 to-violet-500"></div>
          <span className="text-lg font-semibold tracking-tight text-white">
            Admin Panel
          </span>
        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-8 overflow-y-scroll px-4 py-6">
          <div>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Main
            </p>
            <ul className="space-y-1">
              <li>
                <Link
                  href={"/admin"}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                        bg-indigo-500/10 text-white ring-1 ring-inset ring-indigo-500/50
                      `}
                >
                  {/* hover:bg-white/5 hover:text-white */}
                  {/* <span className={`size-5 rounded-md bg-indigo-400`}></span> */}
                  <Icon icon={"fa7-solid:home"} className="size-5" />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href={"/admin/banners"}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                        hover:bg-white/5 hover:text-white
                      `}
                >
                  <Icon icon={"fa7-solid:images"} className="size-5" />
                  Banners
                </Link>
              </li>
              <li>
                <Link
                  href={"/admin/categories"}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                        hover:bg-white/5 hover:text-white
                      `}
                >
                  <Icon icon={"fa7-solid:sitemap"} className="size-5" />
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href={"/admin/products"}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                        hover:bg-white/5 hover:text-white
                      `}
                >
                  <Icon icon={"fa7-solid:shopping-basket"} className="size-5" />
                  Products
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Card For User */}
        <div className="border-t border-white/5 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="size-10 shrink-0 rounded-full bg-linear-to-br from-amber-400 to-rose-500">
              {loggedInUser?.image?.url ? (
                <Image
                  src={loggedInUser?.image?.url as string}
                  width={32}
                  height={32}
                  className="w-full rounded-full"
                  alt={loggedInUser?.name}
                  crossOrigin="anonymous"
                />
              ) : (
                <></>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {loggedInUser?.name}
              </p>
              <p className="truncate text-xs text-gray-400">
                {loggedInUser?.email}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}