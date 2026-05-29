"use client";

import { useState } from "react";
import type { Variant } from "@/lib/types";

export function VariantPicker({
  label = "Color",
  variants,
  value,
  onChange,
}: {
  label?: string;
  variants: Variant[];
  value?: string;
  onChange?: (variantName: string) => void;
}) {
  const [internal, setInternal] = useState<string>(value ?? variants[0]?.name ?? "");
  const active = value ?? internal;

  function select(name: string) {
    if (value === undefined) setInternal(name);
    onChange?.(name);
  }

  return (
    <div className="variant-picker">
      <div className="picker-label">
        {label} <span className="count">({variants.length})</span>
      </div>
      <div className="variant-grid" role="radiogroup" aria-label={label}>
        {variants.map((v) => {
          const isActive = v.name === active;
          return (
            <button
              key={v.name}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`variant-card ${isActive ? "is-active" : ""}`}
              onClick={() => select(v.name)}
            >
              <span className="v-expand" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 4h6v6" />
                  <path d="M20 4 10 14" />
                  <path d="M10 20H4v-6" />
                  <path d="m4 20 10-10" />
                </svg>
              </span>
              {v.image ? (
                <span
                  className="v-img"
                  style={{ backgroundImage: `url(${v.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="v-img v-tinted"
                  style={{ ["--c" as never]: v.color }}
                  aria-hidden="true"
                />
              )}
              <span className="v-label">{v.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
