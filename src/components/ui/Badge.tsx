"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "success" | "warning" | "outline";
  icon?: ReactNode;
}

export default function Badge({
  children,
  className,
  variant = "primary",
  icon,
}: BadgeProps) {
  const variantClasses = {
    primary: "bg-gradient-to-r from-[#ff2d92] to-[#e91e8c] text-white",
    secondary: "bg-gradient-to-r from-[#9333ea] to-[#7c3aed] text-white",
    success: "bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white",
    warning: "bg-gradient-to-r from-[#f59e0b] to-[#d97706] text-white",
    outline: "bg-transparent border border-[#ff2d92] text-[#ff2d92]",
  };

  return (
    <motion.span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium",
        variantClasses[variant],
        className
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      {icon && <span className="text-xs">{icon}</span>}
      {children}
    </motion.span>
  );
}
