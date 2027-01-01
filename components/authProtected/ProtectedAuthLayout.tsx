'use client';
import {Provider} from "react-redux"
import {store} from "@/lib/config/Store"
import { ReactNode } from "react";

export default function AuthProtectedLayout({children}: Readonly<{children: ReactNode}>) {
  return (
    <>
      <Provider store={store}>
        {children}
      </Provider>
    </>
  );
}
