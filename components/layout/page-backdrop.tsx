"use client";

import { useTheme } from "next-themes";
import type { ReactNode } from "react";

import { ShaderFlow } from "../shaders/shader-flow";

/** Monochrome silk. Light grey on light theme, charcoal on dark theme. */
export function PageBackdrop(): ReactNode {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden">
      <div className="silk absolute inset-0 opacity-60 md:opacity-100">
        <ShaderFlow
          brightness={1}
          iterations={10}
          flowSpeed={[0, 0.1]}
          colorLowA={dark ? [0.04, 0.04, 0.04] : [0.72, 0.72, 0.72]}
          colorHighA={dark ? [0.3, 0.3, 0.3] : [1, 1, 1]}
        />
      </div>
    </div>
  );
}
