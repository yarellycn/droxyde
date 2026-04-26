"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { inter, rajdhani } from "@/app/font";

export type ToastVariant = "success" | "error";

interface ToastProps {
  id: string;
  tag: string;
  title: string;
  desc: string;
  variant?: ToastVariant;
  duration?: number;
  onDismiss: (id: string) => void;
  icon: React.ReactNode;
}

const VARIANT_COLORS: Record<ToastVariant, string> = {
  success: "#00e676",
  error: "#ff3d57",
};

export function Achivement({
  id,
  tag,
  title,
  desc,
  variant = "success",
  duration = 4000,
  onDismiss,
  icon,
}: ToastProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const color = VARIANT_COLORS[variant];

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(id), duration);
    const bar = barRef.current;
    if (bar) {
      requestAnimationFrame(() => {
        bar.style.transition = `transform ${duration}ms linear`;
        bar.style.transform = "scaleX(0)";
      });
    }
    return () => clearTimeout(timer);
  }, [duration, id, onDismiss]);

  return (
    <div className="w-80 bg-[#1f2337] border border-[#353a50] rounded-[14px] overflow-hidden animate-in slide-in-from-right-full duration-300">
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, ${color}, #895af6)` }}
      />
      <div className="flex items-center gap-3 px-3.5 py-3">
        <div
          className="shrink-0 w-10 h-10 rounded-[10px] flex items-center justify-center border"
          style={{ background: `${color}18`, borderColor: `${color}55` }}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p
            className={`${inter.className} text-[9px] font-semibold tracking-widest uppercase mb-0.5`}
            style={{ color }}
          >
            {tag}
          </p>
          <p
            className={`${rajdhani.className} text-[#f2f5f8] text-[15px] font-bold tracking-wider uppercase leading-tight`}
          >
            {title}
          </p>
          <p
            className={`${inter.className} text-[#8a94a8] text-[11px] mt-0.5 leading-snug`}
          >
            {desc}
          </p>
        </div>
        <button
          onClick={() => onDismiss(id)}
          className="shrink-0 text-[#8a94a8] hover:text-[#f2f5f8] transition-colors cursor-pointer"
        >
          <X size={14} />
        </button>
      </div>
      <div className="h-0.5 bg-[#262b40]">
        <div
          ref={barRef}
          className="h-full origin-left"
          style={{ background: `linear-gradient(90deg, ${color}, #895af6)` }}
        />
      </div>
    </div>
  );
}
