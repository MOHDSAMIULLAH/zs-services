import { ViewTransition, type ReactNode } from "react";

/** Crossfades between pages. Browsers without view transitions switch instantly. */
export default function PageTransition({ children }: { readonly children: ReactNode }) {
  return (
    <ViewTransition enter="auto" exit="auto" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
