import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CabeceraSitio } from "../components/CabeceraSitio/CabeceraSitio";
import { SelectorLegislatura } from "../components/SelectorLegislatura/SelectorLegislatura";

const OPCIONES = [
  { id: "xvi", etiqueta: "Legislatura XVI", detalle: "2026 – hoy" },
  { id: "xv", etiqueta: "Legislatura XV", detalle: "2023 – 2026" },
];

function Demo({ conSelector }: { conSelector: boolean }) {
  const [leg, setLeg] = useState("xvi");
  const [actual, setActual] = useState("Votaciones");
  return (
    <CabeceraSitio
      nombre={conSelector ? "El Congreso en tu mano" : "en tu mano"}
      enlaceInicio={(p) => <a href="#inicio" {...p} />}
      sub={conSelector ? <SelectorLegislatura opciones={OPCIONES} actual={leg} onElegir={setLeg} /> : "Qué se vota y quién te representa"}
      navEtiqueta="Secciones"
      nav={["Votaciones", "Leyes", "Diputados", "Partidos", "Juegos"].map((t) => (
        <a key={t} href={`#${t}`} aria-current={t === actual ? "page" : undefined} onClick={() => setActual(t)}>
          {t}
        </a>
      ))}
      acciones={<button type="button" className="ds-btn ds-btn--ghost ds-btn--sm">ES</button>}
    />
  );
}

const meta = {
  title: "Marca/CabeceraSitio",
  component: Demo,
  args: { conSelector: true },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ConLegislatura: Story = {};
export const ConFrase: Story = { args: { conSelector: false } };
