import type { Metadata } from "next";

// As linhas ainda têm fotos e textos de exemplo: ficam fora do Google
// (e do mapa do site) até haver conteúdo verdadeiro. Para voltar a mostrar,
// apagar este ficheiro e retirar "linhas" de hiddenFromSearch em lib/site.ts.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function LinhasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
