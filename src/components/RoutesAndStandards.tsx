import { AlertCircle, Building2, Check, ChevronDown, ChevronUp, ExternalLink, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { COMPETENCE_STANDARDS, ROUTES_DATA } from '../data/landingContent';

interface RoutesAndStandardsProps {
  onSelectRouteForDiagnostic: (projectOption: 'Acreditarme como Evaluador Independiente' | 'Crear un Centro de Evaluación') => void;
}

export function RoutesAndStandards({ onSelectRouteForDiagnostic }: RoutesAndStandardsProps) {
  const [activeRouteTab, setActiveRouteTab] = useState<'all' | 'ei' | 'ce'>('all');
  const [expandedStandard, setExpandedStandard] = useState<string>('EC0076');

  const visibleRoutes =
    activeRouteTab === 'all'
      ? ROUTES_DATA
      : ROUTES_DATA.filter((r) => r.id === activeRouteTab);

  return (
    <>
      {/* SECCIÓN 3. ¿QUÉ PUEDES DESARROLLAR? */}
      <section id="rutas" className="border-b border-[#1B2E2A]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#1B2E2A]/65 uppercase">
                Rutas de desarrollo
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1B2E2A] sm:text-3xl lg:text-4xl">
                ¿Qué puedes desarrollar?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1B2E2A]/75">
                La metodología contempla orientación estructurada para dos rutas principales dentro
                del ecosistema de competencias laborales.
              </p>
            </div>

            {/* Interactive Segmented Filter */}
            <div
              role="group"
              aria-label="Filtrar rutas"
              className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#1B2E2A]/12 bg-[#F6F8F7] p-1"
            >
              <button
                type="button"
                onClick={() => setActiveRouteTab('all')}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeRouteTab === 'all'
                    ? 'bg-white text-[#1B2E2A] shadow-xs'
                    : 'text-[#1B2E2A]/70 hover:text-[#1B2E2A]'
                }`}
              >
                Comparar ambas
              </button>
              <button
                type="button"
                onClick={() => setActiveRouteTab('ei')}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeRouteTab === 'ei'
                    ? 'bg-white text-[#1B2E2A] shadow-xs'
                    : 'text-[#1B2E2A]/70 hover:text-[#1B2E2A]'
                }`}
              >
                Evaluador Independiente
              </button>
              <button
                type="button"
                onClick={() => setActiveRouteTab('ce')}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeRouteTab === 'ce'
                    ? 'bg-white text-[#1B2E2A] shadow-xs'
                    : 'text-[#1B2E2A]/70 hover:text-[#1B2E2A]'
                }`}
              >
                Centro de Evaluación
              </button>
            </div>
          </div>

          <div
            className={`mt-10 grid gap-6 ${
              visibleRoutes.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
            }`}
          >
            {visibleRoutes.map((route) => {
              const Icon = route.id === 'ei' ? UserCheck : Building2;
              return (
                <article
                  key={route.id}
                  className="flex flex-col justify-between rounded-xl border border-[#1B2E2A]/12 bg-[#F6F8F7]/60 p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#1B2E2A]/10 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1B2E2A] text-white">
                          <Icon className="h-5 w-5 text-[#79C42B]" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-[#1B2E2A]/60 uppercase">
                            {route.code}
                          </span>
                          <h3 className="text-xl font-bold text-[#1B2E2A]">{route.title}</h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#1B2E2A]/80 sm:text-base">
                      {route.subtitle}
                    </p>

                    <p className="mt-5 text-xs font-bold tracking-wider text-[#1B2E2A] uppercase">
                      {route.focusLabel}
                    </p>

                    <ul className="mt-3 space-y-2.5">
                      {route.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#1B2E2A]/85">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#79C42B]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[#1B2E2A]/10 pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectRouteForDiagnostic(
                          route.id === 'ei'
                            ? 'Acreditarme como Evaluador Independiente'
                            : 'Crear un Centro de Evaluación'
                        )
                      }
                      className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#1B2E2A] px-4 py-2.5 text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#26413b] whitespace-nowrap"
                    >
                      Evaluar esta ruta en el diagnóstico
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#1B2E2A]/12 bg-[#F6F8F7] p-4 sm:p-5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A6192E]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#1B2E2A]/85">
              <strong className="font-semibold text-[#1B2E2A]">Aclaración normativa:</strong> Las
              rutas y los requisitos deben validarse conforme a la normativa y los procedimientos
              oficiales vigentes. No todos los estándares son requisitos universales para cualquier
              persona o proyecto.
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4. EL ESTÁNDAR PROTAGONISTA (EC0076) Y REFERENCIAS */}
      <section id="estandares" className="border-b border-[#1B2E2A]/10 bg-[#F6F8F7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#1B2E2A]/65 uppercase">
              Estándar protagonista · Primer gran paso
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1B2E2A] sm:text-3xl lg:text-4xl">
              EC0076 es el primer gran paso, pero no es todo el camino
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#1B2E2A]/80">
              El <strong>EC0076</strong> es el protagonista de esta ruta inicial, pero{' '}
              <strong>no es todo</strong>: certificarse en EC0076 no basta por sí solo para ser
              Evaluador Independiente ni para tener un Centro Evaluador. Hay que recorrer el camino
              completo, y el EC0076 es el primer gran paso de ese camino.
            </p>
          </div>

          {/* Tarjeta Protagonista: EC0076 */}
          {COMPETENCE_STANDARDS.filter((s) => s.code === 'EC0076').map((ec0076) => (
            <article
              key={ec0076.code}
              className="mt-8 rounded-xl border-2 border-[#1B2E2A] bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#1B2E2A]/70">
                    <span className="font-mono text-sm font-extrabold text-[#1B2E2A] tabular-nums">
                      {ec0076.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ec0076.sncLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#5b981b]">
                      Estándar protagonista del proyecto
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl leading-snug font-bold text-[#1B2E2A] sm:text-2xl">
                    {ec0076.officialName}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#1B2E2A]/85 sm:text-base">
                    <span className="font-semibold text-[#1B2E2A]">Propósito: </span>
                    {ec0076.purpose}
                  </p>

                  <div className="mt-4 grid gap-4 border-t border-[#1B2E2A]/10 pt-4 text-sm leading-relaxed text-[#1B2E2A]/80 sm:grid-cols-2">
                    <div>
                      <p className="font-semibold text-[#1B2E2A]">
                        Su papel dentro del camino completo:
                      </p>
                      <p className="mt-1">{ec0076.projectRole}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1B2E2A]">Situación de vigencia:</p>
                      <p className="mt-1">{ec0076.validityStatus}</p>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-3 lg:w-72">
                  <a
                    href="https://wa.me/5217152553209?text=Hola%2C%20quiero%20inscribirme%20al%20EC0076"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#79C42B] px-5 py-3 text-center text-sm font-bold text-[#1B2E2A] transition-colors hover:bg-[#8ad43c]"
                  >
                    Sí, ya lo quiero: inscribirme ahora
                  </a>
                  <a
                    href={ec0076.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1B2E2A]/20 bg-[#F6F8F7] px-4 py-2.5 text-xs font-semibold text-[#1B2E2A] transition-colors hover:bg-white"
                  >
                    <span>Fuente oficial ({ec0076.officialSourceLabel})</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}

          {/* Aclaración clave sobre EC0076 */}
          <div className="mt-6 rounded-xl border border-[#A6192E]/30 bg-white p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A6192E]" aria-hidden="true" />
              <div className="space-y-1.5 text-sm leading-relaxed text-[#1B2E2A]">
                <p className="font-bold">
                  El EC0076 NO es todo: certificarse en EC0076 no basta por sí solo para ser
                  Evaluador Independiente ni para tener un Centro Evaluador.
                </p>
                <p className="text-[#1B2E2A]/80">
                  Contar con una certificación de competencia no equivale automáticamente a obtener una
                  acreditación ante las instancias competentes. Hay que recorrer el camino completo
                  (requisitos normativos, acreditación, estructura empresarial, marca y captación), y
                  el EC0076 es el primer gran paso de ese camino.
                </p>
              </div>
            </div>
          </div>

          {/* Referencias informativas secundarias */}
          <div className="mt-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-base font-bold text-[#1B2E2A] sm:text-lg">
                  Otros estándares en RENEC (solo como referencia informativa)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#1B2E2A]/70 sm:text-sm">
                  Se muestran únicamente como referencia contextual del ecosistema CONOCER, no como
                  ofertas equivalentes al EC0076.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {COMPETENCE_STANDARDS.filter((s) => s.code !== 'EC0076').map((std) => {
                const isExpanded = expandedStandard === std.code;
                return (
                  <article
                    key={std.code}
                    className="flex flex-col justify-between rounded-xl border border-[#1B2E2A]/12 bg-white/80 p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#1B2E2A]/60">
                            <span className="font-mono font-bold text-[#1B2E2A] tabular-nums">
                              {std.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>Referencia</span>
                          </div>
                          <h4 className="mt-1 text-sm leading-snug font-bold text-[#1B2E2A]">
                            {std.officialName}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedStandard(isExpanded ? '' : std.code)}
                          aria-expanded={isExpanded}
                          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1B2E2A]/15 text-[#1B2E2A] transition-colors hover:bg-[#F6F8F7]"
                          aria-label={
                            isExpanded
                              ? `Contraer referencia de ${std.code}`
                              : `Consultar referencia de ${std.code}`
                          }
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#1B2E2A]/75">
                        {std.purpose}
                      </p>

                      {isExpanded && (
                        <div className="mt-3 space-y-2 border-t border-[#1B2E2A]/10 pt-3 text-xs leading-relaxed text-[#1B2E2A]/75">
                          <p>
                            <span className="font-semibold text-[#1B2E2A]">Contexto: </span>
                            {std.projectRole}
                          </p>
                          <p>
                            <span className="font-semibold text-[#1B2E2A]">Vigencia: </span>
                            {std.validityStatus}
                          </p>
                          <a
                            href={std.officialSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#1B2E2A] underline decoration-[#79C42B] decoration-2 underline-offset-4"
                          >
                            <span>Consultar en RENEC</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>

                    {!isExpanded && (
                      <div className="mt-3 border-t border-[#1B2E2A]/10 pt-2.5">
                        <button
                          type="button"
                          onClick={() => setExpandedStandard(std.code)}
                          className="cursor-pointer text-xs font-semibold text-[#1B2E2A]/80 underline decoration-[#1B2E2A]/25 underline-offset-4 hover:text-[#1B2E2A]"
                        >
                          Ver referencia en RENEC
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
