'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { BaseSyntheticEvent, ReactNode } from "react";


type ButtonPropsType = Readonly<{
  disabled?: boolean, 
  className?: string, 
  type?: 'reset' | 'submit' | 'button', 
  children: ReactNode
}>


export const Button = ({disabled=false, className='', type='submit', children}: ButtonPropsType) => {
  return (
    <>
      <button
        disabled={disabled}
        className={`disabled:scale-100 disabled:cursor-not-allowed w-full flex items-center p-3 cursor-pointer hover:scale-103 transition duration-300 justify-center rounded-full 
          ${
            type === "reset"
              ? "bg-red-800 disabled:bg-red-800/50 text-white"
              : type === "submit"
                ? "bg-teal-800 disabled:bg-teal-800/50 text-white"
                : "bg-gray-50 disabled:bg-gray-800/50 text-gray-800"
          } ${className}
        `}
        type={type}
      >
        {children}
      </button>
    </>
  );
}



export const GoBackButton = ({children}: Readonly<{children: ReactNode}>) => {
  const navigate = useRouter();

  const redirectBack = (e: BaseSyntheticEvent) => {
    e.preventDefault();
    navigate.back()
  };

  return (
    <>
      <Link
        className="bg-teal-800 w-50 p-2 flex items-center justify-center text-white rounded-full"
        href="/"
        onClick={redirectBack}
      >
        {children}
      </Link>
    </>
  );
};
