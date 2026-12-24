import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Segmentado } from "../components/Segmentado/Segmentado";

function Demo() {
  const [v, setV] = useState("Diputados");
  return (
    <Segmentado aria-label="Vista">
      {["Diputados", "Gobierno"].map((t) => (
        <button key={t} type="button" aria-pressed={v === t} onClick={() => setV(t)}>
          {t}
        </button>
      ))}
    </Segmentado>
  );
}

const meta = { title: "Dominio/Segmentado", component: Demo } satisfies Meta<typeof Demo>;

export default meta;
export const DosVistas: StoryObj<typeof meta> = {};
