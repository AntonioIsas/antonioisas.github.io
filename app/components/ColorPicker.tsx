"use client";

import { useState, useEffect, useRef } from "react";
import { Palette } from "lucide-react";

const presets = [
  { name: "Cyan", value: "#06b6d4" },
  { name: "Green", value: "#10b981" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
  { name: "Orange", value: "#f97316" },
];

export default function ColorPicker() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#06b6d4");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("accent-color");
    if (saved) {
      setActive(saved);
      applyColor(saved);
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function applyColor(hex: string) {
    document.documentElement.style.setProperty("--color-accent", hex);
    document.documentElement.style.setProperty("--color-accent-dim", `${hex}20`);
  }

  function selectColor(hex: string) {
    setActive(hex);
    localStorage.setItem("accent-color", hex);
    applyColor(hex);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-text-muted transition-colors hover:text-text"
        aria-label="Pick accent color"
        aria-expanded={open}
      >
        <Palette size={18} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 rounded-lg border border-border bg-bg-card p-3 shadow-lg">
          <div className="flex gap-2">
            {presets.map((p) => (
              <button
                key={p.value}
                onClick={() => selectColor(p.value)}
                className={`h-6 w-6 rounded-full transition-all ${
                  active === p.value
                    ? "ring-2 ring-offset-2 ring-offset-bg-card"
                    : "hover:scale-110"
                }`}
                style={{
                  backgroundColor: p.value,
                  boxShadow: active === p.value ? `0 0 0 2px ${p.value}` : undefined,
                }}
                aria-label={p.name}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
