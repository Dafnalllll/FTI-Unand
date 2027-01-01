"use client";

import { useId } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

const INDICATOR_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

const CONTENT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface FilterOption<T extends string = string> {
  value: T;
  label: string;
  icon?: LucideIcon;
  count?: number;
  dotColor?: string;
  dotBorder?: boolean;
}

export type FilterPillsVariant = "pill" | "card" | "editorial" | "segmented";
export type FilterPillsSize = "sm" | "md" | "lg";

export interface FilterPillsProps<T extends string = string> {
  options: readonly FilterOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  variant?: FilterPillsVariant;
  size?: FilterPillsSize;
  layoutId?: string;
  ariaLabel?: string;
  role?: "tablist" | "group";
  className?: string;
  itemClassName?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  indicatorClassName?: string;
}

const VARIANT_STYLES: Record<
  FilterPillsVariant,
  {
    container: string;
    item: string;
    active: string;
    inactive: string;
    indicator: string;
    countActive: string;
    countInactive: string;
  }
> = {
  pill: {
    container: "flex flex-wrap items-center gap-2",
    item: "rounded-full border",
    active: "border-transparent text-white",
    inactive:
      "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950",
    indicator: "-inset-px rounded-full bg-slate-950 shadow-sm",
    countActive: "text-slate-300",
    countInactive: "text-slate-400",
  },
  card: {
    container: "flex flex-wrap items-center gap-3",
    item: "rounded-2xl border shadow-lg",
    active: "border-transparent text-white shadow-xl",
    inactive:
      "border-slate-200/80 bg-white/90 text-slate-700 backdrop-blur-xl hover:bg-slate-100 hover:text-slate-900",
    indicator: "-inset-px rounded-2xl bg-slate-900 shadow-xl",
    countActive: "text-slate-300",
    countInactive: "text-slate-400",
  },
  editorial: {
    container: "flex flex-wrap items-center gap-1.5",
    item: "rounded-none border",
    active: "border-transparent text-white",
    inactive:
      "border-[#171717]/25 bg-white/15 text-[#171717] hover:border-[#171717]",
    indicator: "-inset-px rounded-none bg-[#171717]",
    countActive: "text-white/75",
    countInactive: "text-[#171717]/55",
  },
  segmented: {
    container: "inline-flex items-center border border-[#111111]/30 bg-white/15",
    item: "rounded-none border-r border-[#111111]/25 last:border-r-0",
    active: "text-white",
    inactive: "text-[#333333] hover:text-[#111111]",
    indicator: "inset-0 rounded-none bg-[#111111]",
    countActive: "text-white/75",
    countInactive: "text-[#555555]",
  },
};

const SIZE_STYLES: Record<
  FilterPillsSize,
  { button: string; icon: string }
> = {
  sm: {
    button: "px-3 py-1.5 text-[11px] font-bold gap-1.5",
    icon: "h-3.5 w-3.5",
  },
  md: {
    button: "h-10 px-4 text-xs font-bold gap-2",
    icon: "h-4 w-4",
  },
  lg: {
    button: "px-6 py-3 text-sm font-semibold gap-2",
    icon: "h-4 w-4",
  },
};

export default function FilterPills<T extends string = string>({
  options,
  value,
  onChange,
  variant = "pill",
  size = "md",
  layoutId,
  ariaLabel,
  role = "group",
  className = "",
  itemClassName = "",
  activeClassName = "",
  inactiveClassName = "",
  indicatorClassName = "",
}: FilterPillsProps<T>) {
  const generatedId = useId();
  const groupId = layoutId ?? `filter-pills-${generatedId}`;
  const indicatorId = `${groupId}-indicator`;
  const styles = VARIANT_STYLES[variant];
  const sizeStyle = SIZE_STYLES[size];
  const isTablist = role === "tablist";

  return (
    <LayoutGroup id={groupId}>
      <div
        role={role}
        aria-label={ariaLabel}
        className={`${styles.container} ${className}`}
      >
        {options.map((option) => {
          const isActive = value === option.value;
          const Icon = option.icon;

          return (
            <motion.button
              key={option.value}
              type="button"
              role={isTablist ? "tab" : undefined}
              aria-selected={isTablist ? isActive : undefined}
              aria-pressed={!isTablist ? isActive : undefined}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.12 }}
              onClick={() => onChange(option.value)}
              className={`relative inline-flex cursor-pointer select-none items-center justify-center transition-colors duration-200 ${styles.item} ${sizeStyle.button} ${
                isActive
                  ? `${styles.active} ${activeClassName}`
                  : `${styles.inactive} ${inactiveClassName}`
              } ${itemClassName}`}
            >
              {isActive && (
                <motion.span
                  layoutId={indicatorId}
                  transition={INDICATOR_SPRING}
                  aria-hidden="true"
                  className={`pointer-events-none absolute z-0 ${styles.indicator} ${indicatorClassName}`}
                />
              )}

              <span className="relative z-10 inline-flex items-center gap-[inherit]">
                {option.dotColor && (
                  <i
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 shrink-0 ${
                      option.dotBorder ? "border border-[#777777]" : ""
                    }`}
                    style={{ backgroundColor: option.dotColor }}
                  />
                )}
                {Icon && (
                  <Icon
                    className={`${sizeStyle.icon} shrink-0`}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                )}
                <span>{option.label}</span>
                {typeof option.count === "number" && (
                  <span
                    className={`transition-colors duration-200 ${
                      isActive ? styles.countActive : styles.countInactive
                    }`}
                  >
                    ({option.count})
                  </span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

export interface FilterTransitionProps {
  transitionKey: string | number;
  children: React.ReactNode;
  className?: string;
}

export function FilterTransition({
  transitionKey,
  children,
  className = "",
}: FilterTransitionProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={transitionKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: CONTENT_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
