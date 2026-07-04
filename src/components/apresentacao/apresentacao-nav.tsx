"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowDown,
  CalendarClock,
  Download,
  Gauge,
  List,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

export type ApresentacaoSlide = {
  id: string;
  n: string;
  label: string;
};

/**
 * Navegação client-side da apresentação: índice lateral com scroll-spy,
 * botões anterior/próximo e ações (baixar / agendar). Não altera o conteúdo
 * dos slides, que continuam renderizados pelo Server Component da página —
 * este componente só observa e controla o scroll até cada `id`.
 */
export function ApresentacaoNav({ slides }: { slides: ApresentacaoSlide[] }) {
  const [activeId, setActiveId] = React.useState(slides[0]?.id ?? "");
  const [indexOpen, setIndexOpen] = React.useState(false);
  const [downloadNotice, setDownloadNotice] = React.useState(false);

  // O slide ativo é derivado da posição de scroll do container (cada slide
  // ocupa a altura da viewport), em vez de IntersectionObserver — mais
  // confiável dentro do container com scroll-snap aninhado.
  React.useEffect(() => {
    const container = document.getElementById("apresentacao-scroll");
    if (!container) return;

    const sections = slides
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const updateActive = () => {
      const pivot = container.scrollTop + container.clientHeight / 2;
      let closest = sections[0];
      let closestDistance = Infinity;
      for (const section of sections) {
        const center = section.offsetTop + section.offsetHeight / 2;
        const distance = Math.abs(center - pivot);
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = section;
        }
      }
      setActiveId(closest.id);
    };

    let timeout: ReturnType<typeof setTimeout> | null = null;
    const handleScroll = () => {
      if (timeout) return;
      timeout = setTimeout(() => {
        timeout = null;
        updateActive();
      }, 100);
    };

    updateActive();
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", handleScroll);
      if (timeout) clearTimeout(timeout);
    };
  }, [slides]);

  const activeIndex = Math.max(
    0,
    slides.findIndex((s) => s.id === activeId)
  );

  const scrollToSlide = React.useCallback((id: string) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
    } as ScrollIntoViewOptions);
  }, []);

  const goTo = React.useCallback(
    (offset: number) => {
      const nextIndex = activeIndex + offset;
      const target = slides[nextIndex];
      if (target) scrollToSlide(target.id);
    },
    [activeIndex, slides, scrollToSlide]
  );

  React.useEffect(() => {
    if (!downloadNotice) return;
    const timeout = setTimeout(() => setDownloadNotice(false), 2500);
    return () => clearTimeout(timeout);
  }, [downloadNotice]);

  // Atalhos de teclado: seta/PageDown avança, seta/PageUp volta, Home/End
  // pulam pro primeiro/último slide, Esc tira o foco do controle atual.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const targetTag = (event.target as HTMLElement | null)?.tagName;
      if (targetTag === "INPUT" || targetTag === "TEXTAREA") return;

      switch (event.key) {
        case "ArrowRight":
        case "PageDown":
          event.preventDefault();
          goTo(1);
          break;
        case "ArrowLeft":
        case "PageUp":
          event.preventDefault();
          goTo(-1);
          break;
        case "Home":
          event.preventDefault();
          if (slides[0]) scrollToSlide(slides[0].id);
          break;
        case "End":
          event.preventDefault();
          if (slides[slides.length - 1])
            scrollToSlide(slides[slides.length - 1].id);
          break;
        case "Escape":
          (document.activeElement as HTMLElement | null)?.blur();
          setIndexOpen(false);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, slides, scrollToSlide]);

  return (
    <>
      {/* Rail de progresso — um segmento por slide, preenchido até o slide
          atual. A numeração "01/02..." em cada slide continua existindo,
          mas este rail é quem reflete a posição real no scroll. */}
      <div
        role="progressbar"
        aria-label="Progresso da apresentação"
        aria-valuemin={1}
        aria-valuemax={slides.length}
        aria-valuenow={activeIndex + 1}
        className="fixed inset-x-0 top-0 z-50 flex h-1 gap-0.5 bg-background/80 px-0.5 backdrop-blur-sm"
      >
        {slides.map((slide, index) => {
          const isDone = index < activeIndex;
          const isActive = index === activeIndex;
          return (
            <span
              key={slide.id}
              aria-hidden="true"
              className={cn(
                "h-full flex-1 origin-left motion-safe:transition-[transform,background-color] motion-safe:duration-300",
                isDone && "scale-y-100 bg-electric/70",
                isActive && "scale-y-150 bg-highlight shadow-[0_0_8px_-1px_var(--highlight)]",
                !isDone && !isActive && "scale-y-100 bg-border"
              )}
            />
          );
        })}
      </div>

      {/* Índice lateral — desktop */}
      <aside className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <nav
          aria-label="Índice da apresentação"
          className="max-h-[70vh] w-56 overflow-y-auto rounded-2xl border border-border bg-card/80 p-3 shadow-lg backdrop-blur"
        >
          <ol className="flex flex-col gap-0.5">
            {slides.map((slide) => (
              <li key={slide.id}>
                <button
                  type="button"
                  onClick={() => scrollToSlide(slide.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    slide.id === activeId
                      ? "bg-electric/10 font-medium text-electric"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  )}
                  aria-current={slide.id === activeId ? "true" : undefined}
                >
                  <span className="font-mono text-[10px] opacity-70">
                    {slide.n}
                  </span>
                  <span className="truncate">{slide.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </aside>

      {/* Índice — mobile/tablet, via drawer */}
      <div className="fixed bottom-24 left-4 z-40 xl:hidden">
        {indexOpen && (
          <nav
            aria-label="Índice da apresentação"
            className="mb-3 max-h-[50vh] w-64 overflow-y-auto rounded-2xl border border-border bg-card/95 p-3 shadow-xl backdrop-blur"
          >
            <ol className="flex flex-col gap-0.5">
              {slides.map((slide) => (
                <li key={slide.id}>
                  <button
                    type="button"
                    onClick={() => {
                      scrollToSlide(slide.id);
                      setIndexOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors",
                      slide.id === activeId
                        ? "bg-electric/10 font-medium text-electric"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    )}
                  >
                    <span className="font-mono text-[10px] opacity-70">
                      {slide.n}
                    </span>
                    <span className="truncate">{slide.label}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <button
          type="button"
          onClick={() => setIndexOpen((v) => !v)}
          aria-expanded={indexOpen}
          aria-label={indexOpen ? "Fechar índice" : "Abrir índice"}
          className="flex size-11 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {indexOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <List className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Barra de ações flutuante */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-4">
        <div className="flex w-full max-w-3xl items-center gap-1.5 rounded-2xl border border-border bg-card/90 p-1.5 shadow-xl backdrop-blur sm:gap-2">
          <button
            type="button"
            onClick={() => goTo(-1)}
            disabled={activeIndex <= 0}
            aria-label="Slide anterior"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            disabled={activeIndex >= slides.length - 1}
            aria-label="Próximo slide"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowDown className="size-4" aria-hidden="true" />
          </button>

          <span className="hidden shrink-0 px-1 font-mono text-[11px] text-muted-foreground sm:block">
            {activeIndex + 1}/{slides.length}
          </span>

          <span className="mx-1 h-6 w-px shrink-0 bg-border" aria-hidden="true" />

          <div className="relative flex-1">
            <button
              type="button"
              onClick={() => setDownloadNotice(true)}
              aria-label="Baixar apresentação (em breve)"
              className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Baixar apresentação</span>
              <span className="sm:hidden">Baixar</span>
            </button>
            {downloadNotice && (
              <div
                role="status"
                className="absolute bottom-full left-1/2 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-lg border border-border bg-popover px-3 py-2 text-center text-xs text-popover-foreground shadow-lg"
              >
                PDF em produção — em breve disponível para download.
              </div>
            )}
          </div>

          <Link
            href="/diagnostico"
            aria-label="Fazer diagnóstico"
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Gauge className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Diagnóstico</span>
            <span className="sm:hidden">Diag.</span>
          </Link>

          <Link
            href="/agendar"
            aria-label="Agendar conversa"
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric to-pulse px-3 py-2 text-sm font-medium text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CalendarClock className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Agendar conversa</span>
            <span className="sm:hidden">Agendar</span>
          </Link>
        </div>
      </div>
    </>
  );
}
