import type { IncomingMessage, ServerResponse } from 'http';
import { app } from '../server/index.js';

/**
 * Vercel Serverless Function entrypoint forwarding all `/api/*` requests to Express `app`.
 * Restores the original path/query when rewritten from `/api/(.*)` -> `/api/index?__path=$1`.
 */
export default function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost');
      const rewrittenPath = parsed.searchParams.get('__path');
      if (rewrittenPath !== null) {
        parsed.searchParams.delete('__path');
        const remainingQuery = parsed.searchParams.toString();
        const normalizedSubpath = rewrittenPath.replace(/^\/+/, '');
        req.url = `/api/${normalizedSubpath}${remainingQuery ? `?${remainingQuery}` : ''}`;
      }
    } catch {
      // Keep original req.url if parsing fails
    }
  }

  return app(req as any, res as any);
}
