/**
 * First-load visibility.
 *
 * Every page is prerendered to HTML, so on the first page of a visit the
 * content can be on screen before any JavaScript has downloaded. That only
 * works if nothing starts hidden, so entrance animations that begin at
 * `opacity: 0` are skipped for that first page. Once it is interactive, later
 * client-side navigations animate as designed.
 */
let firstPageShown = false;

/** Called once the first page has hydrated (see FirstPageShown in App.tsx). */
export function markFirstPageShown(): void {
  firstPageShown = true;
  document.documentElement.classList.remove("first-paint");
}

/**
 * Use as motion's `initial`: `initial={enterFrom({ opacity: 0 })}`.
 * Returns `false` (render in the final state, no entrance) while the first
 * page of the visit is being shown, and the given state afterwards. On the
 * server it always returns `false`, so prerendered HTML is never hidden.
 */
export function enterFrom<T>(state: T): T | false {
  return firstPageShown ? state : false;
}
