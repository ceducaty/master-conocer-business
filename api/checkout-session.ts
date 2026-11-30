import { retrieveCheckoutSessionHandler } from '../server/stripeCheckout.ts';

interface VercelRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Método no permitido.' });
    return;
  }

  const sessionId = req.query?.session_id;
  const result = await retrieveCheckoutSessionHandler(
    Array.isArray(sessionId) ? sessionId[0] : sessionId
  );
  res.status(result.status).json(result.body);
}
