import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "navy" | "outline-light" | "outline-navy";
export type ButtonSize = "regular" | "compact";

const base =
  "sweep inline-flex items-center justify-center gap-2.5 text-center font-semibold leading-tight select-none [font-stretch:106%]";

const variants: Readonly<Record<ButtonVariant, string>> = {
  primary: "bg-green text-navy [--sweep-color:var(--color-green-lift)]",
  navy: "bg-navy text-white [--sweep-color:var(--color-charcoal)]",
  "outline-light":
    "border border-white/45 text-white [--sweep-color:var(--color-white)] hover:text-navy hover:border-white",
  "outline-navy":
    "border border-navy text-navy [--sweep-color:var(--color-navy)] hover:text-white",
};

const sizes: Readonly<Record<ButtonSize, string>> = {
  regular: "min-h-13 px-6 py-3 text-base",
  compact: "min-h-11 px-4 py-2 text-[0.95rem]",
};

function buttonClasses(variant: ButtonVariant, size: ButtonSize, className?: string): string {
  return cn(base, sizes[size], variants[variant], className);
}

type ButtonLinkProps = {
  readonly href: string;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  /** Layout only, such as width or margin. Use size for padding and height. */
  readonly className?: string;
  /** For files in /public. The browser saves the file instead of opening a page. */
  readonly isDownload?: boolean;
  readonly children: ReactNode;
};

/** Internal routes use Link. Phone, email, WhatsApp and other external targets use a plain anchor. */
export function ButtonLink({ href, variant = "primary", size = "regular", className, isDownload = false, children }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  if (isDownload) {
    return (
      <a href={href} download className={classes}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  const opensNewTab = href.startsWith("https://");
  return (
    <a
      href={href}
      className={classes}
      {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {opensNewTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
};

export function Button({ variant = "primary", size = "regular", className, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={buttonClasses(variant, size, cn("disabled:cursor-not-allowed disabled:opacity-60", className))}
    />
  );
}
