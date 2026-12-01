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
  //
  // progressiveChunkSize: by default React "outlines" any Suspense boundary
  // larger than about 12 kB. The page then ships with the loading fallback in
  // place, the real content in a hidden block further down, and an inline
  // script that swaps them. That is right for streaming, but wrong for a
  // static file: the content must sit where it belongs, with no placeholder.
  // Raising the limit keeps every boundary inline. scripts/prerender.mjs
  // fails the build if a placeholder ever appears again.
  const {prelude} = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    {progressiveChunkSize: Number.MAX_SAFE_INTEGER},
  );
  return new Response(prelude).text();
}

export {ROUTES, NOT_FOUND, publicPath, langOf} from './seo/routes';
export {getSeo, renderHeadTags} from './seo/head';
export {SITE, absoluteUrl} from './seo/site';
export {heroPreloadTags} from './data/heroImage';
