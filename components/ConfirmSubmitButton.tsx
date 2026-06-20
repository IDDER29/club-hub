"use client";

import { useFormStatus } from "react-dom";

/**
 * Submit button for a server-action <form> that confirms before submitting
 * and shows a pending state. Place inside the <form action={...}>.
 */
export default function ConfirmSubmitButton({
  confirm,
  children,
  className,
  pendingLabel = "Working…",
  "aria-label": ariaLabel,
}: {
  confirm: string;
  children: React.ReactNode;
  className?: string;
  pendingLabel?: string;
  "aria-label"?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={ariaLabel}
      onClick={(e) => {
        if (!window.confirm(confirm)) e.preventDefault();
      }}
      className={`${className ?? ""} disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {pending ? (
        <span className="inline-flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[18px] animate-spin" aria-hidden="true">progress_activity</span>
          {pendingLabel}
        </span>
      ) : (
        children
      )}
    </button>
  );
}
