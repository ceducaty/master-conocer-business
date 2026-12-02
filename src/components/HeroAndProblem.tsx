import { ArrowRight, ArrowUpRight, Cpu, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { BRAND_ASSETS, PROBLEM_POINTS } from '../data/landingContent';

const HOTMART_PLAN_URL = 'https://pay.hotmart.com/X108752152C';

interface HeroSectionProps {
  onGoToDiagnostic: () => void;
  onGoToHowItWorks: () => void;
}

export function HeroSection({ onGoToDiagnostic, onGoToHowItWorks }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="inicio" className="border-b border-[#1B2E2A]/10 bg-white pt-5 pb-8 sm:pt-7 sm:pb-11">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="text-[clamp(1.6rem,2.55vw,2.35rem)] leading-[1.15] font-normal tracking-tight text-[#1B2E2A]">
              <strong className="font-bold">El EC0076 NO LO ES TODO</strong>
              <span className="font-normal">
                , solo es el inicio para construir tu propio proyecto empresarial dentro del Sistema
                CONOCER
              </span>
            </h1>

            {/* Franja destacada */}
            <div className="mt-3.5 inline-flex w-full items-center gap-2.5 rounded-lg border-l-4 border-[#79C42B] bg-[#1B2E2A] px-4 py-2.5 text-[#FFDF00] sm:w-fit">
              <Sparkles className="h-4 w-4 shrink-0 text-[#79C42B]" aria-hidden="true" />
              <span className="text-xs font-extrabold tracking-wider uppercase sm:text-sm">
                PROCESO ASISTIDO POR INTELIGENCIA ARTIFICIAL
              </span>
            </div>

            {/* Botones existentes del hero */}
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onGoToDiagnostic}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1B2E2A] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition-colors duration-150 hover:bg-[#26413b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2E2A] sm:text-sm whitespace-nowrap shrink-0"
              >
                <span>QUIERO DESARROLLAR MI PROYECTO</span>
                <ArrowRight className="h-4 w-4 text-[#FFDF00]" aria-hidden="true" />
              </button>

              <a
                href="https://wa.me/5217152553209?text=Hola%2C%20quiero%20inscribirme%20al%20EC0076"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#79C42B] px-4 py-2.5 text-xs font-bold text-[#1B2E2A] transition-colors duration-150 hover:bg-[#8ad43c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2E2A] sm:text-sm whitespace-nowrap shrink-0"
              >
                <span>Sí, ya lo quiero: inscribirme ahora</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onGoToHowItWorks}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-[#1B2E2A]/25 bg-white px-4 py-2.5 text-xs font-bold tracking-wide text-[#1B2E2A] transition-colors duration-150 hover:bg-[#F6F8F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2E2A] sm:text-sm whitespace-nowrap shrink-0"
              >
                CONOCE CÓMO FUNCIONA
              </button>
            </div>

            {/* Bloque compacto y destacado: PLAN RECOMENDADO */}
            <div className="mt-4 rounded-xl border-2 border-[#1B2E2A] bg-[#F6F8F7] p-3.5 sm:p-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#A6192E]" aria-hidden="true" />
                <p className="text-[11px] font-extrabold tracking-wider text-[#1B2E2A] uppercase sm:text-xs">
                  PLAN RECOMENDADO
                </p>
              </div>
              <p className="mt-1 text-sm leading-snug font-bold text-[#1B2E2A]">
                Agente de IA Multiplícate CONOCER: el sistema que te construye tu negocio de
                certificaciones.
              </p>
              <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#1B2E2A]/75">
                  La certificación y el plan se venden por separado.
                </p>
                <a
                  href={HOTMART_PLAN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#FFDF00] px-4 py-2 text-xs font-extrabold text-[#1B2E2A] transition-colors duration-150 hover:bg-[#ffe838] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2E2A] whitespace-nowrap"
                >
                  <span>Quiero el plan recomendado</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Visual Composition */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-[#1B2E2A]/12 bg-[#F6F8F7]">
              {!heroImgError ? (
                <img
                  src={BRAND_ASSETS.heroIllustration}
                  alt="Emprendedor diseñando la estructura de su proyecto empresarial con herramientas digitales y planificación asistida por inteligencia artificial"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-[#F6F8F7] p-8 text-center">
                  <Cpu className="h-12 w-12 text-[#1B2E2A]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-bold text-[#1B2E2A]">
                    Arquitectura Empresarial &amp; Asistencia Digital
                  </p>
                  <p className="mt-1 max-w-sm text-sm text-[#1B2E2A]/70">
                    Planeación de ruta Evaluador Independiente o Centro de Evaluación paso a paso.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProblemSectionProps {
  onGoToDiagnostic: () => void;
}

export function ProblemSection({ onGoToDiagnostic }: ProblemSectionProps) {
  return (
    <section id="problema" className="border-b border-[#1B2E2A]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#1B2E2A]/65 uppercase">
            El problema real al emprender
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1B2E2A] sm:text-3xl lg:text-4xl">
            Tener conocimientos sobre CONOCER no significa tener un negocio preparado para operar
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#1B2E2A]/75">
            Muchas personas conocen el valor de las certificaciones de competencia, pero al intentar
            estructurar un proyecto propio se detienen ante la falta de orden operativo y comercial.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEM_POINTS.map((item) => (
            <article
              key={item.index}
              className="flex flex-col justify-between rounded-xl border border-[#1B2E2A]/10 bg-[#F6F8F7]/65 p-5"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#79C42B] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#1B2E2A]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1B2E2A]/75">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-[#1B2E2A] px-6 py-6 text-white sm:px-8 sm:py-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="max-w-3xl text-base leading-relaxed font-medium text-white/95 sm:text-lg">
              No se trata solamente de conocer el sistema CONOCER. Se trata de organizar los
              elementos necesarios para desarrollar un proyecto empresarial.
            </p>
            <button
              type="button"
              onClick={onGoToDiagnostic}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#79C42B] px-5 py-2.5 text-sm font-bold text-[#1B2E2A] transition-colors hover:bg-[#8ad43c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF00] whitespace-nowrap"
            >
              Evaluar mi situación
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
