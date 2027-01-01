'use client';

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import {Provider} from "react-redux"
import { store } from "@/lib/config/Store";

export default function Header() {
  return (
    <Provider store={store}>
      <header className="w-full flex flex-col">
        <div className="hidden w-full lg:flex justify-between px-20 py-1 bg-primary">
          <p className="uppercase text-primary-50 text-sm">
            Built for Nepal By Nepal
          </p>
          <p className="uppercase text-primary-50 text-sm">
            Complimentary whole Nepal shipping on orders over Npr. 5,000 •
            Sustainable craft guaranteed
          </p>
          {/* <select name="" className="text-primary-50 text-sm">
          <option value="NPR">Npr.</option>
        </select> */}
        </div>

        <nav className="hidden xl:flex px-20 justify-start items-center py-3 shadow gap-10">
          <div className="max-w-16">
            <Link href={"/"}>
              <Image
                src={"/logo.webp"}
                className="size-15"
                width={100}
                height={100}
                alt="logo"
              />
            </Link>
          </div>

          <div className="flex w-full items-center justify-between">
            <div className="">
              <nav>
                <ul className="flex gap-10 uppercase text-primary font-semibold text-lg">
                  <li className=" hover:underline hover:font-bold">
                    <Link href={"/category/furnitrue"}>Furniture</Link>
                  </li>
                  <li className=" hover:underline hover:font-bold">
                    <Link href={"/category/groceries"}>Groceries</Link>
                  </li>
                  <li className=" hover:underline hover:font-bold">
                    <Link href={"/category/kitech-items"}>
                      Kitchen Accessories
                    </Link>
                  </li>
                  <li className=" hover:underline hover:font-bold">
                    <Link href={"/category/smart-phones"}>Smart Phones</Link>
                  </li>
                  <li className=" hover:underline hover:font-bold">
                    <Link href={"/category/sales"}>Sales</Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="flex grow px-20 gap-3">
              <form action="" className="w-full">
                <input
                  type="search"
                  className="w-full bg-gray-200 p-2 px-5 rounded-full shadow placeholder:italic placeholder:underline"
                  placeholder="Enter your search keyword"
                />
              </form>
            </div>

            <div className="flex shrink gap-3 items-center justify-between">
              <Link href={"/wishlist"}>
                <Icon icon={"hugeicons:heart"} className="size-6 " />
              </Link>
              <Link href={"/cart"}>
                <Icon icon={"hugeicons:shopping-cart-01"} className="size-6 " />
              </Link>
              <div className="flex gap-3">
                <Link
                  className="w-full px-5 bg-amber-800 p-2 rounded-full text-white font-semibold"
                  href={"/login"}
                >
                  Login
                </Link>
                <Link
                  className="w-full px-5 bg-amber-800 p-2 rounded-full text-white font-semibold"
                  href={"/register"}
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </Provider>
  );
}