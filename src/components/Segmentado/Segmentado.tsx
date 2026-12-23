import type { HTMLAttributes } from "react";
import "./Segmentado.css";

/** Hijos directos `a`/`button`; el elegido lleva `aria-current`, `aria-pressed` o `aria-selected`. */
export function Segmentado({ className = "", ...rest }: HTMLAttributes<HTMLElement>) {
  return <nav className={`ds-seg ${className}`.trim()} {...rest} />;
}
