/**
 * Build-time entry: renders one route to an HTML string.
 * Used only by scripts/prerender.mjs, never shipped to the browser.
 */
import {StrictMode} from 'react';
import {prerender} from 'react-dom/static';
import {StaticRouter} from 'react-router-dom';
import App from './App.tsx';

export async function render(url: string): Promise<string> {
  // prerender() waits for every lazy route and Suspense boundary to resolve.
  const {prelude} = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return new Response(prelude).text();
}

export {ROUTES, NOT_FOUND} from './seo/routes';
export {getSeo, renderHeadTags} from './seo/head';
export {SITE, absoluteUrl} from './seo/site';
