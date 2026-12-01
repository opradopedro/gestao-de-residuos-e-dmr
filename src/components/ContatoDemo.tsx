import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { DEMO_MODE } from "@/lib/demo-mode";
import { linkWhatsApp, SITE_ORLA, WHATSAPP_EXIBICAO } from "@/lib/contato";

const ESPERA_MS = 2 * 60 * 1000; // 2 minutos no site
const CHAVE_INICIO = "dmr_demo_inicio";
const CHAVE_FECHADO = "dmr_demo_popup_fechado";

function ler(chave: string): string | null {
  try {
    return sessionStorage.getItem(chave);
  } catch {
    return null;
  }
}
function gravar(chave: string, valor: string) {
  try {
    sessionStorage.setItem(chave, valor);
  } catch {
    /* navegador sem sessionStorage: o popup só deixa de lembrar */
  }
}

/** Popup pequeno que aparece uma vez, depois de 2 minutos de visita (só na demonstração). */
export function PopupContato() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!DEMO_MODE || ler(CHAVE_FECHADO)) return;
    const inicio = Number(ler(CHAVE_INICIO)) || Date.now();
    gravar(CHAVE_INICIO, String(inicio));
    const falta = Math.max(0, ESPERA_MS - (Date.now() - inicio));
    const t = window.setTimeout(() => setAberto(true), falta);
    return () => window.clearTimeout(t);
  }, []);

  if (!DEMO_MODE || !aberto) return null;

  const fechar = () => {
    gravar(CHAVE_FECHADO, "1");
    setAberto(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Contato"
      className="fixed bottom-4 right-4 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-lg border border-border bg-card p-4 shadow-lg"
    >
      <button
        type="button"
        onClick={fechar}
        aria-label="Fechar"
        className="absolute right-2 top-2 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <X className="size-4" />
      </button>
      <p className="pr-6 text-sm text-foreground">
        Se você quer um sistema assim para sua rotina, clique para entrar em contato.
      </p>
      <a
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={fechar}
        className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        <MessageCircle className="size-4" />
        Chamar no WhatsApp
      </a>
    </div>
  );
}

/** Rodapé fixo no fim do conteúdo (só na demonstração). */
export function RodapeContato() {
  if (!DEMO_MODE) return null;
  return (
    <footer className="mt-8 border-t border-border px-4 py-4 text-sm text-muted-foreground">
      Se você quer um sistema assim para sua rotina,{" "}
      <a
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-primary underline underline-offset-2"
      >
        clique para entrar em contato
      </a>{" "}
      pelo WhatsApp {WHATSAPP_EXIBICAO}. Sistema criado pela{" "}
      <a href={SITE_ORLA} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        Orla Studio
      </a>
      .
    </footer>
  );
}
