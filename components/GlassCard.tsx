import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
  hover?: boolean;
};

export default function GlassCard({
  children,
  className = "",
  as: As = "div",
  hover = true
}: Props) {
  return (
    <As
      className={cn(
        "glass rounded-2xl p-6",
        hover && "card-hover",
        className
      )}
    >
      {children}
    </As>
  );
}
