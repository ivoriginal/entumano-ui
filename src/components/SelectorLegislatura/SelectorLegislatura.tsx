import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import "./SelectorLegislatura.css";

export type OpcionLegislatura = {
  id: string;
  /** «Legislatura XVI». */
  etiqueta: string;
  /** «2026 – hoy». */
  detalle?: string;
};

export type SelectorLegislaturaProps = {
  opciones: OpcionLegislatura[];
  actual: string;
  onElegir: (id: string) => void;
  etiquetaAccesible?: string;
};

/**
 * Selector de legislatura que va debajo del nombre en `CabeceraSitio`.
 * Teclado: flechas, Inicio, Fin, Enter para elegir y Esc para cerrar.
 */
export function SelectorLegislatura({
  opciones,
  actual,
  onElegir,
  etiquetaAccesible = "Legislatura",
}: SelectorLegislaturaProps) {
  const [abierta, setAbierta] = useState(false);
  const indiceActual = Math.max(0, opciones.findIndex((o) => o.id === actual));
  const [foco, setFoco] = useState(indiceActual);
  const caja = useRef<HTMLDivElement>(null);
  const idLista = useId();

  useEffect(() => {
    if (!abierta) return;
    setFoco(indiceActual);
    const fuera = (e: MouseEvent) => {
      if (!caja.current?.contains(e.target as Node)) setAbierta(false);
    };
    document.addEventListener("mousedown", fuera);
    return () => document.removeEventListener("mousedown", fuera);
  }, [abierta, indiceActual]);

  const elegir = (id: string) => {
    setAbierta(false);
    if (id !== actual) onElegir(id);
  };

  const alTeclear = (e: KeyboardEvent) => {
    if (e.key === "Tab") return setAbierta(false);
    if (e.key === "Escape") {
      if (abierta) e.preventDefault();
      return setAbierta(false);
    }
    if (!abierta) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      return setAbierta(true);
    }
    const ultimo = opciones.length - 1;
    const mover: Record<string, number> = {
      ArrowDown: Math.min(ultimo, foco + 1),
      ArrowUp: Math.max(0, foco - 1),
      Home: 0,
      End: ultimo,
    };
    if (e.key in mover) {
      e.preventDefault();
      setFoco(mover[e.key]!);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      elegir(opciones[foco]!.id);
    }
  };

  const vigente = opciones[indiceActual];
  if (!vigente) return null;

  return (
    <div className="ds-leg" ref={caja}>
      <button
        type="button"
        className="ds-leg__boton"
        aria-haspopup="listbox"
        aria-expanded={abierta}
        aria-controls={abierta ? idLista : undefined}
        aria-activedescendant={abierta ? `${idLista}-${opciones[foco]!.id}` : undefined}
        onClick={() => setAbierta((v) => !v)}
        onKeyDown={alTeclear}
      >
        {vigente.etiqueta}
        <svg className="ds-leg__flecha" viewBox="0 0 12 12" aria-hidden>
          <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {abierta ? (
        <div id={idLista} role="listbox" aria-label={etiquetaAccesible} className="ds-leg__lista">
          {opciones.map((o, i) => (
            <div
              key={o.id}
              id={`${idLista}-${o.id}`}
              role="option"
              aria-selected={o.id === actual}
              className={`ds-leg__opcion${i === foco ? " ds-leg__opcion--foco" : ""}`}
              onMouseEnter={() => setFoco(i)}
              onMouseDown={(e) => {
                e.preventDefault();
                elegir(o.id);
              }}
            >
              <span aria-hidden>{o.id === actual ? "✓" : ""}</span>
              <span>{o.etiqueta}</span>
              {o.detalle ? <span className="ds-leg__detalle">{o.detalle}</span> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
