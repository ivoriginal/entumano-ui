import type { Meta, StoryObj } from "@storybook/react-vite";
import { AvisoCookies } from "../components/AvisoCookies/AvisoCookies";
import { ApoyoCapsula } from "../components/ApoyoCapsula/ApoyoCapsula";

const meta = {
  title: "Dominio/AvisoCookies",
  component: AvisoCookies,
  parameters: { layout: "fullscreen" },
  args: {
    onAceptar: () => {},
    onRechazar: () => {},
    children: (
      <>
        ¿Nos dejas medir las visitas? Usamos una herramienta de estadísticas (PostHog, con servidores en la UE) para
        saber qué páginas se visitan y mejorar la web. No hay publicidad ni vendemos datos. La web funciona igual si
        dices que no. <a href="#privacidad">Política de privacidad</a>.
      </>
    ),
  },
} satisfies Meta<typeof AvisoCookies>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Aviso: Story = { render: (args) => <div style={{ minHeight: 320 }}><AvisoCookies {...args} /></div> };

/** Con la cápsula de apoyo: sube y queda encima del aviso. */
export const ConCapsula: Story = {
  render: (args) => (
    <div style={{ minHeight: 360 }}>
      <ApoyoCapsula siempreVisible />
      <AvisoCookies {...args} />
    </div>
  ),
};
