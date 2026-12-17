import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Frame({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("coss-frame", className)}>{children}</div>;
}

export function FrameHeader({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("coss-frame__header", className)}>{children}</div>;
}

export function FrameTitle({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <h3 className={cn("coss-frame__title", className)}>{children}</h3>;
}

export function FrameDescription({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <p className={cn("coss-frame__desc", className)}>{children}</p>;
}

export function FramePanel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("coss-frame__panel", className)}>{children}</div>;
}

export function FrameFooter({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("coss-frame__footer", className)}>{children}</div>;
}
