import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const HOTMART_PLAN_URL = 'https://pay.hotmart.com/X108752152C';

const BUILT_DELIVERABLES = [
  'Tu negocio de certificaciones CONOCER montado desde cero: la ruta completa para operar como Evaluador Independiente o Centro Evaluador, paso a paso.',
  'Tu página web publicada: tu negocio en internet, listo para recibir clientes.',
  'Tu equipo de marketing con inteligencia artificial configurado en 1 día: un agente que trabaja con tu objetivo, vender tus certificaciones.',
  'Tu primera campaña de publicidad creada en Meta Ads y tu contenido de lanzamiento: 5 publicaciones diarias adaptadas a cada red, con imágenes que venden creadas con IA.',
  'Tu canal de venta conectado: los interesados llegan directo a tu WhatsApp o a tu página de pago.',
] as const;

export function WhatWeBuildSection() {
  return (
    <section
      id="que-se-construye"
      className="border-b border-[#1B2E2A]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#A6192E]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wider text-[#1B2E2A]/70 uppercase">
              Plan recomendado · Multiplícate CONOCER
            </p>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1B2E2A] sm:text-3xl lg:text-4xl">
            Esto es lo que se te construye
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BUILT_DELIVERABLES.map((item, idx) => (
            <article
              key={item}
              className={`flex items-start gap-3.5 rounded-xl border border-[#1B2E2A]/12 bg-[#F6F8F7]/75 p-5 sm:p-6 ${
                idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#79C42B]"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed font-medium text-[#1B2E2A] sm:text-base">
                {item}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-[#1B2E2A] px-6 py-6 text-white sm:px-8 sm:py-7">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <p className="max-w-3xl text-sm leading-relaxed font-medium text-white/95 sm:text-base">
              <strong className="font-bold text-[#FFDF00]">
                Plan recomendado: Multiplícate CONOCER
              </strong>{' '}
              — incluye los módulos de negocio CONOCER, páginas web y equipo de marketing. Se vende
              por separado de tu certificación.
            </p>
            <a
              href={HOTMART_PLAN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#79C42B] px-5 py-3 text-sm font-bold text-[#1B2E2A] transition-colors duration-150 hover:bg-[#8ad43c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFDF00] whitespace-nowrap"
            >
              <span>Quiero el plan recomendado</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
