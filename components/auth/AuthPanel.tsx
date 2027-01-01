import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

type AuthPanelProps = {
  kicker: string;
  title: string;
  description: string;
  points: string[];
  children: ReactNode;
};

export default function AuthPanel({
  kicker,
  title,
  description,
  points,
  children,
}: AuthPanelProps) {
  return (
    <section className="bg-neutral px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="flex flex-col justify-between gap-10 bg-teal-900 px-8 py-10 text-primary-50 sm:px-10">
          <div className="flex flex-col gap-8">
            
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                {kicker}
              </p>
              <h1 className="text-4xl font-semibold leading-tight">{title}</h1>
              <p className="max-w-sm text-sm leading-6 text-primary-50/80">
                {description}
              </p>
            </div>
          </div>
          <ul className="flex flex-col gap-3 text-sm">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-secondary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </aside>
        <div className="px-6 py-10 sm:px-10 lg:px-12">{children}</div>
      </div>
    </section>
  );
}
