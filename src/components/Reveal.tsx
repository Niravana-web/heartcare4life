import type { ReactNode } from "react";

/** Layout wrapper. It used to load framer-motion for a fade that never ran after hydration, at ~130KB of script per page. */
export default function Reveal({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "li" | "article" }) {
  return <Tag className={className}>{children}</Tag>;
}
