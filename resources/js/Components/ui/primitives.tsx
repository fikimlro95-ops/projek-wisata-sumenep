"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Link, InertiaLinkProps } from "@inertiajs/react";
import { Star } from "lucide-react";

/* ---------------- Button ---------------- */
type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "danger" | "accent";
type ButtonSize = "sm" | "md" | "lg" | "icon";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-highlight text-white shadow-lg shadow-highlight/25 hover:brightness-105",
  accent: "bg-accent text-[#04161d] shadow-lg shadow-accent/25 hover:brightness-105",
  secondary: "bg-dark text-white hover:bg-dark/90 dark:bg-white dark:text-dark",
  outline: "border border-border bg-card/60 backdrop-blur hover:border-secondary/50 hover:bg-card",
  ghost: "hover:bg-muted",
  danger: "bg-destructive text-white hover:brightness-110",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
  icon: "h-10 w-10",
};

export function Button({
  variant = "primary", size = "md", className, ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return (
    <button
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-display font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
        buttonVariants[variant], buttonSizes[size], className,
      )}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary", size = "md", className, ...props
}: Omit<InertiaLinkProps, "size"> & { variant?: ButtonVariant; size?: ButtonSize }) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-display font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]",
        buttonVariants[variant], buttonSizes[size], className,
      )}
      {...props}
    />
  );
}

/* ---------------- Card ---------------- */
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]", className)} {...props} />;
}

/* ---------------- Badge ---------------- */
type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "orange";
export function Badge({ variant = "default", className, ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  const variants: Record<BadgeVariant, string> = {
    default: "bg-muted text-foreground",
    success: "bg-accent/15 text-[#0a9d78] dark:text-accent",
    warning: "bg-highlight/15 text-highlight",
    danger: "bg-destructive/15 text-destructive",
    info: "bg-secondary/15 text-secondary",
    orange: "bg-highlight text-white",
  };
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide", variants[variant], className)}
      {...props}
    />
  );
}

/* ---------------- Inputs ---------------- */
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-11 w-full rounded-xl border border-input bg-card px-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20",
          className,
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/20",
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full appearance-none rounded-xl border border-input bg-card px-4 text-sm outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20",
        className,
      )}
      {...props}
    />
  );
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground", className)} {...props} />;
}

/* ---------------- StatCard ---------------- */
export function StatCard({ label, value, sub, icon, accent = "secondary" }: {
  label: string; value: string; sub?: string; icon?: React.ReactNode; accent?: "secondary" | "accent" | "highlight" | "primary";
}) {
  const accents: Record<string, string> = {
    secondary: "bg-secondary/12 text-secondary",
    accent: "bg-accent/15 text-[#0a9d78] dark:text-accent",
    highlight: "bg-highlight/15 text-highlight",
    primary: "bg-primary/10 text-primary dark:text-white",
  };
  return (
    <Card className="card-hover flex items-center gap-4 p-5">
      {icon && <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl", accents[accent])}>{icon}</div>}
      <div className="min-w-0">
        <div className="truncate font-display text-2xl font-extrabold">{value}</div>
        <div className="truncate text-xs font-semibold text-muted-foreground">{label}</div>
        {sub && <div className="mt-0.5 truncate text-[11px] text-muted-foreground">{sub}</div>}
      </div>
    </Card>
  );
}

/* ---------------- StarRating ---------------- */
export function StarRating({ value, size = 14, className }: { value: number; size?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`Rating ${value} dari 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(value) ? "fill-highlight text-highlight" : "fill-muted text-muted"} strokeWidth={0} />
      ))}
    </span>
  );
}

/* ---------------- EmptyState ---------------- */
export function EmptyState({ icon, title, description, action }: {
  icon: React.ReactNode; title: string; description?: string; action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-ocean-soft text-secondary">{icon}</div>
      <h3 className="font-display text-lg font-extrabold">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/* ---------------- LoadingSkeleton ---------------- */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton rounded-2xl", className)} />;
}

/* ---------------- SectionHeading ---------------- */
export function SectionHeading({ eyebrow, title, description, center = true }: {
  eyebrow?: string; title: React.ReactNode; description?: string; center?: boolean;
}) {
  return (
    <div className={cn("mb-10", center && "mx-auto max-w-2xl text-center")}>
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.15em] text-secondary">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-base text-muted-foreground text-pretty">{description}</p>}
    </div>
  );
}
