import { useEffect, useRef, type ReactNode } from "react";
import { LogoHemiciclo } from "../LogoHemiciclo/LogoHemiciclo";
import "./CabeceraSitio.css";

export type EnlaceInicioProps = {
  className: string;
  children: ReactNode;
  "aria-hidden"?: true;
  tabIndex?: number;
};

export type CabeceraSitioProps = {
  /** Nombre de la web: «El Congreso en tu mano». */
  nombre: ReactNode;
  /** Pinta el enlace a la portada con el router de cada web: `(p) => <Link to="/" {...p} />`. */
  enlaceInicio: (props: EnlaceInicioProps) => ReactNode;
  /** Va justo debajo del nombre: selector de legislatura o una frase corta. */
  sub?: ReactNode;
  /** Enlaces directos (`a` o `button`), sin envoltorios. El activo lleva `aria-current="page"`. */
  nav?: ReactNode;
  navEtiqueta?: string;
  /** Idioma, menú ⋮… a la derecha de todo el bloque de marca. */
  acciones?: ReactNode;
  logo?: ReactNode;
  className?: string;
};

export function CabeceraSitio({
  nombre,
  enlaceInicio,
  sub,
  nav,
  navEtiqueta,
  acciones,
  logo,
  className = "",
}: CabeceraSitioProps) {
  const fila = useRef<HTMLElement>(null);
  const vista = useRef<Element | null>(null);
  // En móvil la fila se desplaza: al cambiar de sección, la activa queda a la vista.
  useEffect(() => {
    const caja = fila.current;
    const activa = caja?.querySelector('[aria-current="page"]') ?? null;
    if (!caja || activa === vista.current) return;
    vista.current = activa;
    if (!activa) return;
    const c = caja.getBoundingClientRect();
    const a = activa.getBoundingClientRect();
    if (a.right > c.right - 20 || a.left < c.left) caja.scrollLeft += a.left - c.left - (c.width - a.width) / 2;
  });
  return (
    <header className={`ds-cab ${className}`.trim()}>
      <div className="ds-cab__fila">
        <div className="ds-cab__marca">
          {/* El nombre ya enlaza a la portada: el logo repite el enlace solo para el ratón. */}
          {enlaceInicio({
            className: "ds-cab__logo",
            "aria-hidden": true,
            tabIndex: -1,
            children: logo ?? <LogoHemiciclo />,
          })}
          <div className="ds-cab__texto">
            {enlaceInicio({ className: "ds-cab__nombre", children: nombre })}
            {sub ? <div className="ds-cab__sub">{sub}</div> : null}
          </div>
        </div>
        {nav ? (
          <nav ref={fila} className="ds-cab__nav" aria-label={navEtiqueta}>
            {nav}
          </nav>
        ) : null}
        {acciones ? <div className="ds-cab__acciones">{acciones}</div> : null}
      </div>
    </header>
  );
}
