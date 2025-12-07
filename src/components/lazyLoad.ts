import { lazy, ReactNode } from "react";

/**
 * Utility function to lazy load components with automatic default export handling
 */
export const lazyLoadComponent = (
  importFunc: () => Promise<{ default: React.ComponentType<any> }>
) => {
  return lazy(importFunc);
};

/**
 * Re-export LoadingFallback for use with Suspense boundaries
 */
export { LoadingFallback } from "./LoadingFallback";
