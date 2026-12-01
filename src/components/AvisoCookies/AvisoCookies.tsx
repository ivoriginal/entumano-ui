import "../Button/Button.css";
import "./AvisoCookies.css";
import { useEffect, useId, useRef, type ReactNode } from "react";

/** Variable CSS (en `<html>`) con el alto del aviso abierto; la usa `ApoyoCapsula` y la puede usar cualquier botón fijo. */
export const VAR_ALTO_AVISO = "--ds-alto-aviso";
/** Clase que lleva `<body>` mientras el aviso está abierto. */
export const CLASE_CON_AVISO = "ds-con-aviso";

export type AvisoCookiesProps = {
  /** Texto del aviso, ya traducido. Puede incluir el enlace a la política de privacidad (el `Link` de la web). */
  children: ReactNode;
  etiquetaAceptar?: string;
  etiquetaRechazar?: string;
  onAceptar: () => void;
  onRechazar: () => void;
};

/**
 * Aviso de analítica: barra fija abajo, a todo el ancho, con Rechazar y Aceptar con el mismo peso
 * (la AEPD pide que rechazar sea tan fácil como aceptar). Mientras está montado publica su alto en
 * `--ds-alto-aviso` para que la cápsula de apoyo y otros botones fijos suban y no queden tapados.
 * La web decide cuándo montarlo (si no hay elección guardada) y guarda la elección en los callbacks.
 */
export function AvisoCookies({
  children,
  etiquetaAceptar = "Aceptar",
  etiquetaRechazar = "Rechazar",
  onAceptar,
  onRechazar,
}: AvisoCookiesProps) {
  const ref = useRef<HTMLElement>(null);
  const idTexto = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const raiz = document.documentElement;
    const publicar = () => raiz.style.setProperty(VAR_ALTO_AVISO, `${el.offsetHeight}px`);
    publicar();
    document.body.classList.add(CLASE_CON_AVISO);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver === "function") {
      ro = new ResizeObserver(publicar);
      ro.observe(el);
    } else {
      window.addEventListener("resize", publicar);
    }
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", publicar);
      raiz.style.removeProperty(VAR_ALTO_AVISO);
      document.body.classList.remove(CLASE_CON_AVISO);
    };
  }, []);

  return (
    <aside ref={ref} className="ds-aviso" role="dialog" aria-labelledby={idTexto} aria-live="polite">
      <div className="ds-aviso-inner">
        <p id={idTexto} className="ds-aviso-texto">
          {children}
        </p>
        <div className="ds-aviso-acciones">
          <button type="button" className="ds-btn ds-btn--ghost ds-aviso-btn" onClick={onRechazar}>
            {etiquetaRechazar}
          </button>
          <button type="button" className="ds-btn ds-btn--ghost ds-aviso-btn" onClick={onAceptar}>
            {etiquetaAceptar}
          </button>
        </div>
      </div>
    </aside>
  );
}
