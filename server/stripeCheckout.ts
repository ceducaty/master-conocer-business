import process from 'node:process';
import Stripe from 'stripe';

export type CheckoutPlanCode =
  | 'multiplicate_ec0076'
  | 'multiplicate_only'
  | 'ec0076_only';

export interface CreateCheckoutInput {
  planCode?: unknown;
  customerEmail?: unknown;
}

export interface CreateCheckoutResult {
  status: number;
  body:
    | {
        sessionId: string;
        url: string;
        amountMxn: number;
        oxxoEnabled: boolean;
        installmentsEnabled: boolean;
      }
    | { error: string };
}

export interface RetrieveCheckoutResult {
  status: number;
  body:
    | {
        id: string;
        status: string | null;
        paymentStatus: string;
        amountTotalMxn: number;
        currency: string;
        concept: string;
        planCode: string;
      }
    | { error: string };
}

const PLAN_CATALOG: Record<
  CheckoutPlanCode,
  { amountMxn: number; name: string; description: string }
> = {
  multiplicate_ec0076: {
    amountMxn: 5800,
    name: 'Programa MULTIPLICATE + Estándar EC0076',
    description:
      'Integración de agentes de IA como segundo empleado ($2,000 MXN) + Evaluación presencial EC0076 con curso de capacitación, evaluación y certificado ($3,800 MXN). Garantía de 7 días.',
  },
  multiplicate_only: {
    amountMxn: 2000,
    name: 'Programa MULTIPLICATE (Agentes de IA)',
    description:
      'Proyecto para integrar agentes de IA como segundo empleado. Garantía de 7 días.',
  },
  ec0076_only: {
    amountMxn: 3800,
    name: 'Estándar EC0076 (Evaluación presencial)',
    description:
      'Evaluación presencial en el Estándar EC0076: incluye curso de capacitación, evaluación y certificado. Garantía de 7 días.',
  },
};

const VALID_HOST_REGEX = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/;
const VALID_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_SESSION_ID_REGEX = /^cs_(test|live)_[A-Za-z0-9_]{10,200}$/;

function getStripeClient(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey) {
    return null;
  }
  return new Stripe(secretKey);
}

export function resolveSafeBaseUrl(headers: {
  'x-forwarded-proto'?: string | string[];
  'x-forwarded-host'?: string | string[];
  host?: string | string[];
}): string | null {
  const rawHost = headers['x-forwarded-host'] ?? headers.host;
  const hostValue = (Array.isArray(rawHost) ? rawHost[0] : rawHost ?? '')
    .split(',')[0]
    .trim();

  if (hostValue && VALID_HOST_REGEX.test(hostValue)) {
    const rawProto = headers['x-forwarded-proto'];
    const protoCandidate = (Array.isArray(rawProto) ? rawProto[0] : rawProto ?? '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const isLocalHost =
      hostValue.startsWith('localhost') || hostValue.startsWith('127.0.0.1');
    const proto =
      protoCandidate === 'http' || protoCandidate === 'https'
        ? protoCandidate
        : isLocalHost
          ? 'http'
          : 'https';
    return `${proto}://${hostValue}`;
  }

  const appUrl = process.env.APP_URL?.trim();
  if (appUrl && appUrl !== 'MY_APP_URL') {
    try {
      const parsed = new URL(appUrl);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.origin;
      }
    } catch {
      return null;
    }
  }

  return null;
}

function isPaymentMethodConfigError(err: unknown): boolean {
  if (!(err instanceof Stripe.errors.StripeInvalidRequestError)) return false;
  const msg = err.message.toLowerCase();
  return (
    msg.includes('oxxo') ||
    msg.includes('installment') ||
    msg.includes('payment_method')
  );
}

export async function createCheckoutSessionHandler(
  input: CreateCheckoutInput,
  headers: {
    'x-forwarded-proto'?: string | string[];
    'x-forwarded-host'?: string | string[];
    host?: string | string[];
  }
): Promise<CreateCheckoutResult> {
  const stripe = getStripeClient();
  if (!stripe) {
    return {
      status: 503,
      body: {
        error:
          'Falta configurar STRIPE_SECRET_KEY en las variables de entorno del servidor para procesar pagos con Stripe.',
      },
    };
  }

  const baseUrl = resolveSafeBaseUrl(headers);
  if (!baseUrl) {
    return {
      status: 400,
      body: { error: 'No se pudo determinar una URL de retorno válida.' },
    };
  }

  const planCodeRaw = typeof input.planCode === 'string' ? input.planCode.trim() : '';
  if (
    planCodeRaw !== 'multiplicate_ec0076' &&
    planCodeRaw !== 'multiplicate_only' &&
    planCodeRaw !== 'ec0076_only'
  ) {
    return {
      status: 400,
      body: { error: 'Modalidad de pago no válida.' },
    };
  }

  const planCode: CheckoutPlanCode = planCodeRaw;
  const plan = PLAN_CATALOG[planCode];
  const amountMxn = plan.amountMxn;
  const itemName = plan.name;
  const itemDescription = plan.description;
  const unitAmountCentavos = Math.round(amountMxn * 100);

  let validatedEmail: string | undefined;
  if (typeof input.customerEmail === 'string' && input.customerEmail.trim().length > 0) {
    const trimmedEmail = input.customerEmail.trim().toLowerCase();
    if (trimmedEmail.length > 120 || !VALID_EMAIL_REGEX.test(trimmedEmail)) {
      return {
        status: 400,
        body: { error: 'El correo electrónico ingresado no tiene un formato válido.' },
      };
    }
    validatedEmail = trimmedEmail;
  }

  const canTryOxxo = amountMxn <= 10000;
  const canTryInstallments = amountMxn >= 300;

  const baseSessionConfig: Omit<
    Stripe.Checkout.SessionCreateParams,
    'allowed_payment_method_types' | 'payment_method_options'
  > = {
    mode: 'payment',
    locale: 'es-419',
    line_items: [
      {
        price_data: {
          currency: 'mxn',
          product_data: {
            name: itemName,
            description: itemDescription,
          },
          unit_amount: unitAmountCentavos,
        },
        quantity: 1,
      },
    ],
    ...(validatedEmail ? { customer_email: validatedEmail } : {}),
    metadata: {
      plan_code: planCode,
      concept: itemName.slice(0, 120),
      source: 'master-conocer-business',
    },
    success_url: `${baseUrl}/?payment=success&session_id={CHECKOUT_SESSION_ID}#pagos`,
    cancel_url: `${baseUrl}/?payment=cancelled#pagos`,
  };

  const attempts: Array<{
    methods: Stripe.Checkout.SessionCreateParams.AllowedPaymentMethodType[];
    withInstallments: boolean;
  }> = [];

  if (canTryOxxo && canTryInstallments) {
    attempts.push({ methods: ['card', 'oxxo'], withInstallments: true });
    attempts.push({ methods: ['card', 'oxxo'], withInstallments: false });
    attempts.push({ methods: ['card'], withInstallments: true });
    attempts.push({ methods: ['card'], withInstallments: false });
  } else if (canTryOxxo) {
    attempts.push({ methods: ['card', 'oxxo'], withInstallments: false });
    attempts.push({ methods: ['card'], withInstallments: false });
  } else if (canTryInstallments) {
    attempts.push({ methods: ['card'], withInstallments: true });
    attempts.push({ methods: ['card'], withInstallments: false });
  } else {
    attempts.push({ methods: ['card'], withInstallments: false });
  }

  let lastError: unknown = null;

  for (const attempt of attempts) {
    try {
      const session = await stripe.checkout.sessions.create({
        ...baseSessionConfig,
        allowed_payment_method_types: attempt.methods,
        ...(attempt.withInstallments
          ? {
              payment_method_options: {
                card: {
                  installments: {
                    enabled: true,
                  },
                },
              },
            }
          : {}),
      });

      if (!session.url) {
        return {
          status: 502,
          body: { error: 'Stripe no devolvió una URL de pago válida.' },
        };
      }

      return {
        status: 200,
        body: {
          sessionId: session.id,
          url: session.url,
          amountMxn,
          oxxoEnabled: attempt.methods.includes('oxxo'),
          installmentsEnabled: attempt.withInstallments,
        },
      };
    } catch (err) {
      lastError = err;
      if (!isPaymentMethodConfigError(err)) {
        break;
      }
    }
  }

  const fallbackMessage =
    lastError instanceof Stripe.errors.StripeError
      ? lastError.message
      : 'No se pudo iniciar la sesión de pago en Stripe.';

  return {
    status: 500,
    body: { error: fallbackMessage },
  };
}

export async function retrieveCheckoutSessionHandler(
  sessionIdParam: unknown
): Promise<RetrieveCheckoutResult> {
  const stripe = getStripeClient();
  if (!stripe) {
    return {
      status: 503,
      body: {
        error:
          'Stripe no está configurado en el servidor para verificar el estado del pago.',
      },
    };
  }

  const sessionId = typeof sessionIdParam === 'string' ? sessionIdParam.trim() : '';
  if (!VALID_SESSION_ID_REGEX.test(sessionId)) {
    return {
      status: 400,
      body: { error: 'El identificador de sesión de pago no es válido.' },
    };
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const amountTotalMxn =
      typeof session.amount_total === 'number'
        ? Math.round(session.amount_total) / 100
        : 0;

    return {
      status: 200,
      body: {
        id: session.id,
        status: session.status,
        paymentStatus: session.payment_status,
        amountTotalMxn,
        currency: (session.currency ?? 'mxn').toUpperCase(),
        concept:
          session.metadata?.concept || 'Pago CEDUCATY – MULTIPLICATE',
        planCode: session.metadata?.plan_code || 'custom',
      },
    };
  } catch (err) {
    const message =
      err instanceof Stripe.errors.StripeError
        ? err.message
        : 'No se pudo consultar el estado de la sesión en Stripe.';
    return {
      status: 404,
      body: { error: message },
    };
  }
}
