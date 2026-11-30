import { AlertCircle, ExternalLink } from 'lucide-react';
import { COMPETENCE_STANDARDS } from '../data/landingContent';

export function StandardsSection() {
  return (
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
      </div>
    </section>
  );
}
