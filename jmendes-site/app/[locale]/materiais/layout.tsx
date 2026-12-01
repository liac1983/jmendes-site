import type { Metadata } from "next";

// Ainda não há materiais no Sanity e a página mostra só «Volte em breve»:
// fica fora do menu, do rodapé, do Google e do mapa do site até haver catálogo.
// Para voltar a mostrar: apagar este ficheiro, retirar "materiais" de
// hiddenFromSearch em lib/site.ts e voltar a ativar a linha em data/navigation.ts.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function MateriaisLayout({ children }: { children: React.ReactNode }) {
  return children;
}
