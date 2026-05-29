"use client";

import { useEffect } from "react";
import NextLink from "next/link";

type Link = { href: string; label: string };

export function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: Link[];
}) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[80] transition-opacity duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <button
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-[rgba(26,26,26,0.42)] backdrop-blur-[2px]"
      />
      <div
        className={`absolute top-0 right-0 h-full w-[min(440px,100vw)] bg-[var(--ivory)] shadow-[-20px_0_50px_rgba(26,26,26,0.10)] flex flex-col p-8 transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="icon-btn self-end"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <ul className="mt-12 grid gap-7 font-display italic text-[40px] leading-none text-[var(--ink)]">
          {links.map((l) => (
            <li key={l.href}>
              <NextLink href={l.href} onClick={onClose}>{l.label}</NextLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
