import {
  AlertCircle,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  CreditCard,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface VerifiedSessionInfo {
  id: string;
  status: string | null;
  paymentStatus: string;
  amountTotalMxn: number;
  currency: string;
  concept: string;
}

const WHATSAPP_NUMBER = '5217152553209';

const WHATSAPP_PAYMENT_MESSAGES = {
  multiplicateEc0076:
    'Hola, quiero inscribirme y realizar mi pago del Programa MULTIPLICATE ($2,000 MXN) + Estándar EC0076 ($3,800 MXN), total $5,800 MXN. ¿Me compartes el enlace para pagar con tarjeta a MSI o en OXXO?',
  multiplicateOnly:
    'Hola, quiero inscribirme y pagar solo el Programa MULTIPLICATE (agentes de IA como segundo empleado) por $2,000 MXN. ¿Me compartes el enlace para pagar con tarjeta a MSI o en OXXO?',
  ec0076Only:
    'Hola, quiero inscribirme y realizar mi pago de Solo el Estándar EC0076 (evaluación presencial con curso de capacitación, evaluación y certificado) por $3,800 MXN. ¿Me compartes el enlace para pagar con tarjeta a MSI o en OXXO?',
} as const;

function buildWhatsAppPaymentUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function formatMxn(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function MultiplicateAndPaymentsSection() {
  const [returnBanner, setReturnBanner] = useState<
    | { type: 'cancelled' }
    | { type: 'loading' }
    | { type: 'verified'; session: VerifiedSessionInfo }
    | { type: 'error'; message: string }
    | null
  >(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paymentParam = params.get('payment');
    const sessionId = params.get('session_id');

    if (paymentParam === 'cancelled') {
      setReturnBanner({ type: 'cancelled' });
      return;
    }

    if (paymentParam === 'success' && sessionId) {
      setReturnBanner({ type: 'loading' });
      fetch(`/api/checkout-session?session_id=${encodeURIComponent(sessionId)}`)
        .then(async (res) => {
          const data = await res.json();
          if (!res.ok) {
            throw new Error(
              typeof data?.error === 'string'
                ? data.error
                : 'No fue posible verificar el estado del pago.'
            );
          }
          setReturnBanner({ type: 'verified', session: data as VerifiedSessionInfo });
        })
        .catch((err: unknown) => {
          setReturnBanner({
            type: 'error',
            message:
              err instanceof Error
                ? err.message
                : 'No fue posible consultar tu comprobante en Stripe.',
          });
        });
    }
  }, []);

  const dismissReturnBanner = () => {
    setReturnBanner(null);
    if (typeof window !== 'undefined') {
      const cleanUrl = `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    }
  };

  return (
    <section id="pagos" className="border-b border-[#1B2E2A]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#1B2E2A]/65 uppercase">
            Programa MULTIPLICATE &amp; Certificación EC0076
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1B2E2A] sm:text-3xl lg:text-4xl">
            Inversión, modalidades y pago directo
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#1B2E2A]/80">
            Elige entre integrar agentes de IA con el programa <strong>MULTIPLICATE</strong> más el
            estándar <strong>EC0076</strong>, o cursar únicamente la evaluación presencial del{' '}
            <strong>EC0076</strong>. Ambas opciones cuentan con pago a MSI con tarjeta de crédito,
            pago en OXXO y 7 días de garantía.
          </p>
        </div>

        {/* Estado de retorno desde Stripe Checkout */}
        {returnBanner && (
          <div className="mt-6 rounded-xl border border-[#1B2E2A]/15 bg-[#F6F8F7] p-5">
            {returnBanner.type === 'loading' && (
              <div className="flex items-center gap-3 text-sm font-medium text-[#1B2E2A]">
                <Loader2 className="h-5 w-5 animate-spin text-[#79C42B]" aria-hidden="true" />
                <span>Verificando el estado de tu pago...</span>
              </div>
            )}

            {returnBanner.type === 'verified' && (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#79C42B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1B2E2A]">
                      {returnBanner.session.paymentStatus === 'paid'
                        ? '¡Pago confirmado!'
                        : 'Solicitud de pago registrada (pendiente de acreditación)'}
                    </p>
                    <p className="mt-1 text-xs text-[#1B2E2A]/80 sm:text-sm">
                      Concepto: <strong>{returnBanner.session.concept}</strong> · Monto:{' '}
                      <strong>
                        {formatMxn(returnBanner.session.amountTotalMxn)}{' '}
                        {returnBanner.session.currency}
                      </strong>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={dismissReturnBanner}
                  className="shrink-0 cursor-pointer rounded-lg border border-[#1B2E2A]/20 bg-white px-4 py-2 text-xs font-semibold text-[#1B2E2A] hover:bg-[#F6F8F7]"
                >
                  Cerrar aviso
                </button>
              </div>
            )}

            {returnBanner.type === 'cancelled' && (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#A6192E]"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-[#1B2E2A]">
                    El proceso de pago fue cancelado antes de completarse. Puedes intentarlo de
                    nuevo cuando estés listo.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={dismissReturnBanner}
                  className="shrink-0 cursor-pointer rounded-lg border border-[#1B2E2A]/20 bg-white px-4 py-2 text-xs font-semibold text-[#1B2E2A] hover:bg-[#F6F8F7]"
                >
                  Entendido
                </button>
              </div>
            )}

            {returnBanner.type === 'error' && (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 text-sm text-[#A6192E]">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{returnBanner.message}</span>
                </div>
                <button
                  type="button"
                  onClick={dismissReturnBanner}
                  className="shrink-0 cursor-pointer rounded-lg border border-[#1B2E2A]/20 bg-white px-4 py-2 text-xs font-semibold text-[#1B2E2A]"
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        )}

        {/* LAS 2 CARDS PRINCIPALES */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Card 1: Programa MULTIPLICATE + EC0076 */}
          <article className="flex flex-col justify-between rounded-xl border-2 border-[#1B2E2A] bg-[#F6F8F7]/65 p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1B2E2A] px-2.5 py-1 text-xs font-bold text-[#FFDF00]">
                  <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Programa MULTIPLICATE + EC0076</span>
                </span>
                <span className="text-xs font-semibold text-[#5b981b]">
                  7 días de garantía
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[#1B2E2A]">
                Programa MULTIPLICATE
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#1B2E2A]/85 sm:text-base">
                Proyecto que consiste en{' '}
                <strong className="text-[#1B2E2A]">
                  integrar agentes de IA como segundo empleado
                </strong>{' '}
                junto con tu certificación en el Estándar EC0076.
              </p>

              {/* Desglose de inversión */}
              <div className="mt-5 rounded-xl border border-[#1B2E2A]/12 bg-white p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#1B2E2A]/10 pb-3">
                  <span className="text-sm font-medium text-[#1B2E2A]/80">
                    Programa MULTIPLICATE
                  </span>
                  <span className="font-mono text-lg font-bold text-[#1B2E2A] tabular-nums">
                    $2,000 MXN
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#1B2E2A]/10 py-3">
                  <span className="text-sm font-medium text-[#1B2E2A]/80">
                    + Estándar EC0076 (evaluación presencial)
                  </span>
                  <span className="font-mono text-lg font-bold text-[#1B2E2A] tabular-nums">
                    $3,800 MXN
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-3">
                  <span className="text-sm font-bold text-[#1B2E2A]">Total conjunto</span>
                  <span className="font-mono text-2xl font-extrabold text-[#1B2E2A] tabular-nums">
                    $5,800 MXN
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-[#1B2E2A]/85">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#79C42B]" aria-hidden="true" />
                  <span>
                    Integración de <strong>agentes de IA como segundo empleado</strong> (Programa
                    MULTIPLICATE)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#79C42B]" aria-hidden="true" />
                  <span>
                    Evaluación presencial del <strong>Estándar EC0076</strong>: incluye curso de
                    capacitación, evaluación y certificado
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CreditCard
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2E2A]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Pago a MSI</strong> con tarjeta de crédito
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Store className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2E2A]" aria-hidden="true" />
                  <span>
                    También puedes <strong>pagar en OXXO</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5b981b]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>7 días de garantía</strong> en tu inscripción
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 border-t border-[#1B2E2A]/10 pt-5">
              <a
                href={buildWhatsAppPaymentUrl(WHATSAPP_PAYMENT_MESSAGES.multiplicateEc0076)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#79C42B] px-5 py-3 text-sm font-bold text-[#1B2E2A] transition-colors hover:bg-[#8ad43c]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pagar $5,800 MXN por WhatsApp</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppPaymentUrl(WHATSAPP_PAYMENT_MESSAGES.multiplicateOnly)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#1B2E2A]/20 bg-white px-4 py-2 text-xs font-bold text-[#1B2E2A] transition-colors hover:bg-[#F6F8F7]"
              >
                <span>Pagar solo programa MULTIPLICATE ($2,000 MXN) por WhatsApp</span>
              </a>

              <p className="text-center text-xs text-[#1B2E2A]/65">
                Se abre WhatsApp con el mensaje listo para recibir tu enlace de pago (MSI con
                tarjeta u OXXO).
              </p>
            </div>
          </article>

          {/* Card 2: Solo el Estándar EC0076 */}
          <article className="flex flex-col justify-between rounded-xl border border-[#1B2E2A]/15 bg-white p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-md border border-[#1B2E2A]/15 bg-[#F6F8F7] px-2.5 py-1 text-xs font-bold text-[#1B2E2A]">
                  Evaluación presencial
                </span>
                <span className="text-xs font-semibold text-[#5b981b]">
                  7 días de garantía
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[#1B2E2A]">
                Solo el Estándar EC0076
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#1B2E2A]/85 sm:text-base">
                Modalidad directa enfocada únicamente en tu certificación en el estándar{' '}
                <strong>EC0076</strong> con atención presencial.
              </p>

              {/* Precio claro */}
              <div className="mt-5 rounded-xl border border-[#1B2E2A]/12 bg-[#F6F8F7] p-4 sm:p-5">
                <p className="text-xs font-semibold tracking-wider text-[#1B2E2A]/65 uppercase">
                  Costo solo el EC0076
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-extrabold text-[#1B2E2A] tabular-nums">
                    $3,800 MXN
                  </span>
                  <span className="text-xs font-semibold text-[#1B2E2A]/70">
                    · Evaluación presencial
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-[#1B2E2A]/85">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#79C42B]" aria-hidden="true" />
                  <span>
                    Incluye <strong>curso de capacitación</strong> previo
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#79C42B]" aria-hidden="true" />
                  <span>
                    <strong>Evaluación presencial</strong> en el Estándar EC0076
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#79C42B]" aria-hidden="true" />
                  <span>
                    <strong>Certificado</strong> oficial al resultar competente
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CreditCard
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2E2A]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Pago a MSI</strong> con tarjeta de crédito
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Store className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2E2A]" aria-hidden="true" />
                  <span>
                    También puedes <strong>pagar en OXXO</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5b981b]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>7 días de garantía</strong> en tu inscripción
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 border-t border-[#1B2E2A]/10 pt-5">
              <a
                href={buildWhatsAppPaymentUrl(WHATSAPP_PAYMENT_MESSAGES.ec0076Only)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#1B2E2A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#26413b]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pagar $3,800 MXN por WhatsApp</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <p className="text-center text-xs text-[#1B2E2A]/65">
                Se abre WhatsApp con el mensaje listo para recibir tu enlace de pago (MSI con
                tarjeta u OXXO).
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
