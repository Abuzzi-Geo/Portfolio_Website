"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Wraps next-themes with the project's chosen defaults:
 * - dark is the default and primary-designed theme
 * - light is an equally supported, explicit alternative
 * - theme is not derived from OS preference, so the brand's
 *   intended first impression (dark) is consistent for new visitors
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      themes={["dark", "light"]}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
