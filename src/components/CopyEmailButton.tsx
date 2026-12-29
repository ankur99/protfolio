"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  variant?: "default" | "pill";
}

export function CopyEmailButton({
  email,
  label = "Copy email",
  variant = "pill",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(false);
    }
  };

  if (variant === "default") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-live="polite"
        data-cursor="COPY"
        className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors ${
          copied
            ? "border-accent text-accent-text"
            : "border-rule-strong text-ink hover:border-ink"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      data-cursor="COPY"
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-all duration-200 ${
        copied
          ? "border-accent bg-accent/15 text-accent-text"
          : "border-rule-strong text-ink-secondary hover:border-ink hover:text-ink"
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copied to clipboard</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
