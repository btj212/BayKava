import type { ReactNode } from "react";

/** An unverified business fact. Stays visibly highlighted until it is replaced with a verified value. */
export function Ph({ children }: { children?: ReactNode }) {
  if (children === undefined || children === null || children === "") return null;
  return (
    <mark className="bk-ph" style={{ background: "#efe1a8" }}>
      {children}
    </mark>
  );
}

/** Renders a value as plain text once it is known; values still in [brackets] stay highlighted. */
export function Val({ children }: { children: string }) {
  return children.startsWith("[") ? <Ph>{children}</Ph> : <>{children}</>;
}
