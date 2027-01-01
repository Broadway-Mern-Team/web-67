"use client";

import { Icon } from "@iconify/react";
import { useState } from "react";

type AuthPasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
};

export default function AuthPasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  placeholder = "Enter your password",
  error,
}: AuthPasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-primary">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-full bg-neutral px-5 py-3 pe-12 text-sm text-primary outline-none ring-1 ring-primary/10 placeholder:text-primary/40 focus:ring-secondary"
        />
        <button
          type="button"
          className="absolute inset-y-0 right-4 flex items-center text-primary/60"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((current) => !current)}
        >
          <Icon
            icon={visible ? "mdi:eye-off-outline" : "mdi:eye-outline"}
            className="size-5"
          />
        </button>
      </div>
      {error ? (
        <p id={errorId} className="px-2 text-sm text-secondary">
          {error}
        </p>
      ) : null}
    </div>
  );
}
