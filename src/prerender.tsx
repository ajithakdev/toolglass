// Build only (vite.config.ts): the HTML the app renders for a route, so pages have content without JavaScript.
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export async function render(path: string): Promise<string> {
  const errors: unknown[] = [];
  const { prelude } = await prerender(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
    // No chunking: React would stream late content through inline scripts, which the CSP blocks
    { progressiveChunkSize: Infinity, onError: (e) => void errors.push(e) },
  );
  if (errors.length) throw errors[0];
  return new Response(prelude).text();
}
